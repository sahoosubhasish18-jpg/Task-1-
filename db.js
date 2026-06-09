const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

async function init() {
  const db = await open({ filename: path.join(__dirname, 'db.sqlite'), driver: sqlite3.Database });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      price REAL,
      image TEXT
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      total REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      customer_name TEXT,
      customer_email TEXT
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER,
      product_id INTEGER,
      quantity INTEGER,
      price REAL
    );
  `);

  // seed sample products if empty
  const row = await db.get('SELECT COUNT(1) as c FROM products');
  if (row.c === 0) {
    const products = [
      { title: 'T-shirt', description: 'Comfortable cotton T-shirt', price: 19.99, image: '/images/tshirt.jpg' },
      { title: 'Mug', description: 'Ceramic coffee mug', price: 9.99, image: '/images/mug.jpg' },
      { title: 'Cap', description: 'Stylish baseball cap', price: 14.5, image: '/images/cap.jpg' }
    ];
    const insert = 'INSERT INTO products (title,description,price,image) VALUES (?,?,?,?)';
    for (const p of products) await db.run(insert, p.title, p.description, p.price, p.image);
  }

  return db;
}

module.exports = { init };
