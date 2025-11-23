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
        image: "/images/product_image.webp",
        price: "9.99",
        currency: "USD"
    },
    {
        name: "Creative AI Prompt Pack",
        description: "Boost creativity with 50 high-quality AI prompts.",
        author: "Bbb",
        image: "/images/product_image_2.webp",
        price: "14.99",
        currency: "USD"
    },
    {
        name: "Social Media Growth Prompts",
        description: "A curated set of prompts to boost engagement on all platforms.",
        author: "Ccc",
        image: "/images/product_image.webp",
        price: "12.49",
        currency: "USD"
    },
    {
        name: "E-commerce Product Description Pack",
        description: "Generate high-converting product descriptions effortlessly.",
        author: "Ddd",
        image: "/images/product_image_2.webp",
        price: "11.99",
        currency: "USD"
    },
    {
        name: "YouTube Content Ideas Bundle",
        description: "100+ unique video ideas tailored for any niche.",
        author: "Eee",
        image: "/images/product_image.webp",
        price: "8.99",
        currency: "USD"
    },
    {
        name: "Blog Post Starter Kit",
        description: "Prompts designed to kickstart long-form content writing.",
        author: "Fff",
        image: "/images/product_image_2.webp",
        price: "10.50",
        currency: "USD"
    },
    {
        name: "Brand Identity Prompt Collection",
        description: "Clarify your brand message with expert-crafted prompts.",
        author: "Ggg",
        image: "/images/product_image.webp",
        price: "13.25",
        currency: "USD"
    },
    {
        name: "Marketing Strategy Prompt Pack",
        description: "Develop powerful strategies with structured prompts.",
        author: "Hhh",
        image: "/images/product_image_2.webp",
        price: "15.75",
        currency: "USD"
    },
    {
        name: "Personal Development Prompts",
        description: "Prompts focused on reflection, planning, and motivation.",
        author: "Iii",
        image: "/images/product_image.webp",
        price: "7.99",
        currency: "USD"
    }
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
})

app.get('/prompt', (req, res) =>
{
    const context = {};
    res.render('prompt_detail', {products: products.slice(0, 4)});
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