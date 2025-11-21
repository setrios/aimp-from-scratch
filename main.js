const ejs = require('ejs');
const path = require('path');
const express = require('express');
const i18n = require('i18n');
// need cookie-parser to save locale settings while browsing

const app = express();

// setup i18n
i18n.configure({
    locales: ["en", "uk"],        // supported languages
    directory: "./locales",       // where translations live
    defaultLocale: "en",
    queryParameter: "lang",       // allows ?lang=uk
    autoReload: true,             // reloads JSON files on change
    objectNotation: true
});

// put data as context to optimize indexing of page using schema in html file
const products = [
    {
        name: "Prompt for something",
        description: "Doing something interesting unique and special",
        author: "Aaa",
        image: "/images/product_image.png",
        price: "9.99",
        currency: "USD"
    },
    {
        name: "Creative AI Prompt Pack",
        description: "Boost creativity with 50 high-quality AI prompts.",
        author: "Bbb",
        image: "/images/product_image_2.png",
        price: "14.99",
        currency: "USD"
    },
    // more products
];


app.use(i18n.init);

// Set EJS as the templating engine
app.engine('html', ejs.renderFile);
app.set('view engine', 'html');

// Set the directory where template files are located
app.set('views', path.join(__dirname, 'views'));

// serve static
app.use(express.static(path.join(__dirname, 'public')));
app.use('/locales', express.static(path.join(__dirname, 'locales'))); // also locales for i18n

// Define a route
app.get('/', (req, res) =>
{
    res.render('home', {products});
});

app.get('/prompt', (req, res) =>
{
    const context = {};
    res.render('prompt_detail', {products});
});

app.get('/prompt-list', (req, res) =>
{
    const context = {};
    res.render('prompt_list', {products});
});

app.get('/cart', (req, res) =>
{
    const context = {};
    res.render('cart', context);
});

app.get('/login', (req, res) =>
{
    const context = {};
    res.render('login', context);
});

app.get('/signup', (req, res) =>
{
    const context = {};
    res.render('signup', context);
});

app.get('/sell-prompt', (req, res) =>
{
    const context = {};
    res.render('sell_prompt', context);
});

// Start the server
app.listen(3000, () =>
{
    console.log('Server running at http://localhost:3000');
});

// run node
// sudo docker run -p 3000:3000 --name some_node -it --rm -v "$PWD:$PWD" -w "$PWD" node bash

// run serever
// node main.js