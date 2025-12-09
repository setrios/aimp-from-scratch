// Simple Hash Router for demonstration
(function() {
    const routes = {
        '/': '/api/view/home',
        '/home': '/api/view/home',
        '/login': '/api/view/login',
        '/signup': '/api/view/signup'
    };

    async function loadRoute(hash) {
        const route = hash.replace('#', '') || '/';
        const url = routes[route];

        if (!url) {
            console.warn(`Route not found: ${route}`);
            return;
        }

        try {
            showLoading();
            
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            
            const html = await response.text();
            
            // Parse the new HTML
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            // Find old and new elements
            const oldMain = document.querySelector('main');
            const newMain = doc.querySelector('main');
            
            if (oldMain && newMain) {
                // Replace only the main content
                oldMain.replaceWith(newMain);
                
                // Re-run i18n translations on new content
                if (typeof setLanguage === 'function') {
                    setLanguage(document.documentElement.lang || 'en');
                }
                
                // Re-execute any inline scripts in the new main
                const scripts = newMain.querySelectorAll('script');
                scripts.forEach(oldScript => {
                    const newScript = document.createElement('script');
                    Array.from(oldScript.attributes).forEach(attr => 
                        newScript.setAttribute(attr.name, attr.value)
                    );
                    newScript.textContent = oldScript.textContent;
                    newScript.parentNode?.replaceChild(newScript, oldScript);
                });
            }
            
            hideLoading();
        } catch (error) {
            console.error('Error loading route:', error);
            showError('Failed to load page');
            hideLoading();
        }
    }

    // Listen for hash changes
    window.addEventListener('hashchange', () => {
        loadRoute(window.location.hash);
    });

    // Load initial route on page load
    window.addEventListener('DOMContentLoaded', () => {
        if (window.location.hash) {
            loadRoute(window.location.hash);
        }
    });

    // Intercept clicks on hash links
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#/"]');
        if (link) {
            e.preventDefault();
            const hash = link.getAttribute('href');
            window.location.hash = hash;
        }
    });
})();