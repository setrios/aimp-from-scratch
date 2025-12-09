const ItemService = require('../services/ItemService');
const Paginator = require('../utils/Paginator');

class ListView {
    async renderHome(req, res) {
        try {
            const allItems = await ItemService.getAll();
            const items = allItems.slice(0, 8); // take only 8 items
            res.render('home', { products: items });
        } catch (error) {
            console.error('Error loading home page:', error);
            res.render('home', { 
                products: [], 
                error: 'Failed to load products. Please try again later.' 
            });
        }
    }

    async renderPrompts(req, res) {
        try {
            // Extract query params
            const { search, sort, filter_author, page } = req.query;

            // Map to json-server params
            const params = {};
            if (search) params.q = undefined; // We will filter manually
            if (sort) {
                // popularity (default), recent, lowest_price, highest_price
                switch (sort) {
                    case 'lowest_price':
                        params._sort = 'price';
                        params._order = 'asc';
                        break;
                    case 'highest_price':
                        params._sort = 'price';
                        params._order = 'desc';
                        break;
                    case 'recent':
                        params._sort = 'id'; // Assuming higher ID is more recent
                        params._order = 'desc';
                        break;
                    case 'popularity':
                    default:
                        // default sorting
                        break;
                }
            }

            // Fetch filtered items (by everything except author and search)
            let items = await ItemService.getAll(params);

            // Manual search filtering
            if (search) {
                const searchTerms = search.toLowerCase().split(/\s+/).filter(Boolean);
                items = items.filter(item => {
                    const title = item.name.toLowerCase();
                    const desc = item.description.toLowerCase();
                    return searchTerms.every(term => title.includes(term) || desc.includes(term));
                });
            }

            // Manual Author Filtering
            if (filter_author) {
                const authorsToCheck = Array.isArray(filter_author)
                    ? filter_author
                    : [filter_author];

                items = items.filter(item => authorsToCheck.includes(item.author));
            }

            // Fetch ALL items to get unique authors (for the sidebar)
            // Note: In a real large app, this should be a separate aggregated endpoint. 
            // For json-server, fetching all is acceptable for small datasets.
            const allItems = await ItemService.getAll();
            const authors = [...new Set(allItems.map(item => item.author))];

            const currentPage = page ? Number(page) : 1;
            const paginator = new Paginator(items, 6);

            res.render('prompt_list', {
                products: paginator.page(currentPage),
                page: currentPage,
                // Pass back state for UI
                query: {
                    search: search || '',
                    sort: sort || 'popularity',
                    filter_author: filter_author || [] // could be string or array
                },
                authors,
                totalPages: paginator.total_pages
            });
        } catch (error) {
            console.error('Error loading prompts:', error);
            res.render('prompt_list', {
                products: [],
                page: 1,
                query: { search: '', sort: 'popularity', filter_author: [] },
                authors: [],
                totalPages: 0,
                error: 'Failed to load prompts. Please try again later.'
            });
        }
    }

    async renderPromptDetail(req, res) {
        try {
            const id = req.params.id;
            const item = await ItemService.getById(id);
            
            if (!item) {
                return res.status(404).render('prompt_detail', {
                    product: null,
                    products: [],
                    error: 'Prompt not found.'
                });
            }

            const allProducts = await ItemService.getAll();

            // remove current product from similar list
            // Compare as strings since IDs can be strings or numbers
            const similarProducts = allProducts.filter(p => String(p.id) !== String(id)).slice(0, 4); // take only 4 products

            // Init ratings if not exists
            if (!item.ratings) {
                item.ratings = [];
            }

            res.render('prompt_detail', {
                product: item,
                products: similarProducts
            });
        } catch (error) {
            console.error('Error loading prompt detail:', error);
            res.status(500).render('prompt_detail', {
                product: null,
                products: [],
                error: 'Failed to load prompt details. Please try again later.'
            });
        }
    }
}

module.exports = new ListView();
