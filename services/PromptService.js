const http = require('../api/http');

class PromptService {
    async getAll(params = {}) {
        const res = await http.get('/products', { params });
        return res.data;
    }

    async getById(id) {
        const res = await http.get(`/products/${id}`);
        return res.data;
    }

    async create(promptData) {
        const res = await http.post('/products', promptData);
        return res.data;
    }
}

module.exports = new PromptService();