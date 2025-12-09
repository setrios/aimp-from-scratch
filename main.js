const ejs = require('ejs');
const path = require('path');
const express = require('express');
const i18n = require('i18n');
const ListView = require('./controllers/ListView');
const FormController = require('./controllers/FormController');
const ItemService = require('./services/ItemService');

const app = express();

// setup i18n
i18n.configure({
    locales: ["en", "uk"],
    directory: "./locales",
    defaultLocale: "en",
    queryParameter: "lang",
    autoReload: true,
    objectNotation: true
});

app.use(i18n.init);

// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set EJS as the templating engine
app.engine('html', ejs.renderFile);
app.set('view engine', 'html');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));
app.use('/locales', express.static(path.join(__dirname, 'locales')));

/* ---------- ROUTES ---------- */

// View routes
app.get('/', (req, res) => ListView.renderHome(req, res));
app.get('/prompt-list', (req, res) => ListView.renderPrompts(req, res));
app.get('/prompt/:id', (req, res) => ListView.renderPromptDetail(req, res));

app.get('/cart', async (req, res) => {
    try {
        const allProducts = await ItemService.getAll();
        const products = allProducts.slice(0, 4);
        res.render('cart', { products });
    } catch (error) {
        console.error('Error loading cart:', error);
        res.render('cart', { 
            products: [], 
            error: 'Failed to load cart. Please try again later.' 
        });
    }
});

// Auth routes - GET (render forms)
app.get('/login', (req, res) => FormController.renderLogin(req, res));
app.get('/signup', (req, res) => FormController.renderSignup(req, res));

// Auth routes - POST (handle form submissions)
app.post('/login', (req, res) => FormController.handleLogin(req, res));
app.post('/signup', (req, res) => FormController.handleSignup(req, res));

// Sell prompt routes
app.get('/sell-prompt', (req, res) => FormController.renderSellPrompt(req, res));
app.post('/sell-prompt', (req, res) => FormController.handleSellPrompt(req, res));

// Start the server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});

// compile scss to css
// npx sass scss/main.scss public/css/main.css

// run 
// npx json-server --watch db.json --port 3001
// node main.js