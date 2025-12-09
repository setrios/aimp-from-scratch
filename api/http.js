const axios = require('axios');

const http = axios.create({
    baseURL: 'http://localhost:3001',
    timeout: 3000
});

// In-memory cache
const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Cache wrapper for GET requests
// const originalGet = http.get;
// http.get = function(url, config = {}) {
//     const cacheKey = `${url}_${JSON.stringify(config.params || {})}`;
//     const cached = cache.get(cacheKey);

//     // Return cached data if still valid
//     if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
//         return Promise.resolve({ data: cached.data });
//     }

//     // Make request and cache response
//     return originalGet.call(this, url, config)
//         .then(response => {
//             cache.set(cacheKey, {
//                 data: response.data,
//                 timestamp: Date.now()
//             });
//             return response;
//         })
//         .catch(error => {
//             // Return cached data on error if available
//             if (cached) {
//                 console.warn(`Request failed, using cached data for ${url}`);
//                 return Promise.resolve({ data: cached.data });
//             }
//             throw error;
//         });
// };

// Clear cache after PATCH
const originalPatch = http.patch;
http.patch = function(url, data, config) {
    return originalPatch.call(this, url, data, config)
        .then(response => {
            // Очищаємо кеш для цього URL
            const urlBase = url.split('?')[0];
            for (let key of cache.keys()) {
                if (key.startsWith(urlBase)) {
                    cache.delete(key);
                }
            }
            return response;
        });
};

// Clear cache after POST
const originalPost = http.post;
http.post = function(url, data, config) {
    return originalPost.call(this, url, data, config)
        .then(response => {
            cache.clear(); 
            return response;
        });
};

// Clear cache helper
http.clearCache = function() {
    cache.clear();
};

module.exports = http;
