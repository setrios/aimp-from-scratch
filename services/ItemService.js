const http = require('../api/http');

class ItemService {
    async getAll(params = {}) {
        const res = await http.get('/products', { params });
        return res.data;
    }

    async getById(id) {
        const res = await http.get(`/products/${id}`);
        return res.data;
    }
}

module.exports = new ItemService();
