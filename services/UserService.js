const http = require('../api/http');

class UserService {
    async getAll(params = {}) {
        const res = await http.get('/users', { params });
        return res.data;
    }

    async getById(id) {
        const res = await http.get(`/users/${id}`);
        return res.data;
    }

    async getByEmail(email) {
        const res = await http.get('/users', { params: { email } });
        return res.data.length > 0 ? res.data[0] : null;
    }

    async create(userData) {
        const res = await http.post('/users', userData);
        return res.data;
    }
}

module.exports = new UserService();