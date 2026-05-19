const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

// SQLite Database Connection
const db = new sqlite3.Database('./bakery.db', (err) => {

    if (err) {

        console.log(err.message);

    } else {

        console.log("Connected to SQLite Database");

    }

});

// Homepage
app.get('/', (req, res) => {

    res.sendFile(path.join(__dirname, 'public', 'index.html'));

});


// ======================
// TABLES
// ======================

db.run(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT,
    product_name TEXT,
    price REAL,
    quantity INTEGER
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT,
    total REAL,
    order_date TEXT
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    price REAL,
    image TEXT,
    category TEXT
)
`);


// ======================
// AUTH ROUTES
// ======================

app.post('/register', (req, res) => {

    const { username, password } = req.body;

    db.run(
        `INSERT INTO users(username, password)
         VALUES(?, ?)`,
        [username, password],

        function(err){

            if(err){

                res.send("User already exists");

            } else {

                res.send("Registration Successful");

            }

        }
    );

});

app.post('/login', (req, res) => {

    const { username, password } = req.body;

    db.get(
        `SELECT * FROM users
         WHERE username = ? AND password = ?`,
        [username, password],

        (err, row) => {

            if(row){

                res.send("Login Successful");

            } else {

                res.send("Invalid Username or Password");

            }

        }
    );

});


// ======================
// PRODUCTS ROUTES
// ======================

app.get('/products', (req, res) => {

    db.all(
        `SELECT * FROM products`,
        [],
        (err, rows) => {

            if(err){

                console.log(err);

                res.status(500).json(err);

            } else {

                res.json(rows);

            }

        }
    );

});

app.post('/add-product', (req, res) => {

    const {
        name,
        price,
        image,
        category
    } = req.body;

    db.run(
        `INSERT INTO products(name, price, image, category)
         VALUES(?, ?, ?, ?)`,
        [name, price, image, category],

        function(err){

            if(err){

                console.log(err);

                res.status(500).json(err);

            } else {

                res.json({
                    message: "Product Added Successfully"
                });

            }

        }
    );

});


// ======================
// CART ROUTES
// ======================

app.post('/add-to-cart', (req, res) => {

    const {
        username,
        product_name,
        price,
        quantity
    } = req.body;

    db.run(
        `INSERT INTO cart(username, product_name, price, quantity)
         VALUES(?, ?, ?, ?)`,
        [username, product_name, price, quantity],

        function(err){

            if(err){

                res.send("Cart Error");

            } else {

                res.send("Product Added To Cart");

            }

        }
    );

});


// ======================
// PURCHASE ROUTE
// ======================

app.post('/purchase', (req, res) => {

    const { username, total } = req.body;

    const order_date = new Date().toLocaleString();

    db.run(
        `INSERT INTO orders(username, total, order_date)
         VALUES(?, ?, ?)`,
        [username, total, order_date],

        function(err){

            if(err){

                res.send("Order Failed");

            } else {

                res.send("Order Placed Successfully");

            }

        }
    );

});


// ======================
// START SERVER
// ======================

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});