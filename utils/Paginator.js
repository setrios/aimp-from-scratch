class Paginator {
    constructor(items, perPage = 6) {
        this.items = items;
        this.perPage = perPage;
    }

    page(n) {
        const start = (n - 1) * this.perPage;
        return this.items.slice(start, start + this.perPage);
    }

    get total_pages() {
        return Math.ceil(this.items.length / this.perPage);
    }
}

module.exports = Paginator;
