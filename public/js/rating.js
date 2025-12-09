document.addEventListener('DOMContentLoaded', function() {
    const ratingContainer = document.querySelector('.rating-selector__stars');
    const submitButton = document.querySelector('.rating-selector__submit');
    const ratingDisplay = document.querySelector('.rating-display');
    const emptyDisplay = document.querySelector('.rating-display__empty');
    
    if (!ratingContainer || !submitButton) return;
    
    let selectedRating = 0;
    const stars = ratingContainer.querySelectorAll('.star');
    
    // Hover effect
    stars.forEach(star => {
        star.addEventListener('mouseenter', function() {
            const value = parseInt(this.dataset.value);
            highlightStars(value);
        });
    });
    
    ratingContainer.addEventListener('mouseleave', function() {
        highlightStars(selectedRating);
    });
    
    // Click to select
    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.dataset.value);
            highlightStars(selectedRating);
        });
    });
    
    // Submit rating
    submitButton.addEventListener('click', async function() {
        if (selectedRating === 0) {
            return;
        }
        
        const productId = ratingContainer.dataset.productId;
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';
        
        try {
            const response = await fetch(`/api/products/${productId}/rating`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ rating: selectedRating })
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Оновлюємо UI без reload
                updateRatingDisplay(data.product.ratings);
                
                selectedRating = 0;
                highlightStars(0);

                // feedback animation
                submitButton.textContent = 'Rated!';
                submitButton.style.backgroundColor = '#e3ffe5ff'; 
                submitButton.style.color = '#4DBE55'; 
                submitButton.style.borderColor = '#4DBE55'; 
                submitButton.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    submitButton.disabled = false;
                    submitButton.textContent = 'Rate';
                    submitButton.style.color = ''; 
                    submitButton.style.borderColor = ''; 
                    submitButton.style.backgroundColor = ''; // back to original color
                }, 500);

            } else {
                alert(data.error || 'Failed to submit rating');
                submitButton.disabled = false;
                submitButton.textContent = 'Rate';
            }
            
        } catch (error) {
            console.error('Error submitting rating:', error);
            alert('Failed to submit rating. Please try again.');
            submitButton.disabled = false;
            submitButton.textContent = 'Rate';
        }
    });
    
    function highlightStars(count) {
        stars.forEach((star, index) => {
            if (index < count) {
                star.textContent = '★';
                star.classList.add('active');
            } else {
                star.textContent = '☆';
                star.classList.remove('active');
            }
        });
    }
    
    function updateRatingDisplay(ratings) {
        if (ratings.length === 0) return;
        
        const avgRating = ratings.reduce((a, b) => a + b, 0) / ratings.length;
        const roundedRating = Math.round(avgRating);
        const fullStars = '★'.repeat(roundedRating);
        const emptyStars = '☆'.repeat(5 - roundedRating);
        const starsHTML = fullStars + emptyStars;
        
        // Якщо немає display, створюємо його
        if (emptyDisplay) {
            emptyDisplay.remove();
            const newDisplay = document.createElement('div');
            newDisplay.className = 'rating-display';
            newDisplay.innerHTML = `
                <span class="rating-display__stars">${starsHTML}</span>
                <span class="rating-display__average">${avgRating.toFixed(1)}</span>
                <span class="rating-display__count">(${ratings.length} ratings)</span>
            `;
            const ratingSection = document.querySelector('.rating-section');
            ratingSection.insertBefore(newDisplay, document.querySelector('.rating-selector'));
        } else if (ratingDisplay) {
            // Оновлюємо існуючий display
            const starsElement = ratingDisplay.querySelector('.rating-display__stars');
            const avgElement = ratingDisplay.querySelector('.rating-display__average');
            const countElement = ratingDisplay.querySelector('.rating-display__count');
            
            if (starsElement) starsElement.textContent = starsHTML;
            if (avgElement) avgElement.textContent = avgRating.toFixed(1);
            if (countElement) countElement.textContent = `(${ratings.length} ratings)`;
        }
    }
});