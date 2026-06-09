const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();
const SECRET = process.env.JWT_SECRET || 'replace_this_with_secret';

function getUserIdFromReq(req) {
  const h = req.headers.authorization;
  if (!h) return null;
  const parts = h.split(' ');
  if (parts.length !== 2) return null;
  try {
    const payload = jwt.verify(parts[1], SECRET);
    return payload.id;
  } catch (e) { return null; }
}

router.post('/', async (req, res) => {
  const db = req.db;
  const { items, customer_name, customer_email } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'no items' });
  const user_id = getUserIdFromReq(req);
  const total = items.reduce((s,i)=>s + (i.price * i.quantity), 0);
  try {
    const result = await db.run('INSERT INTO orders (user_id,total,customer_name,customer_email) VALUES (?,?,?,?)', user_id, total, customer_name || null, customer_email || null);
    const orderId = result.lastID;
    const stmt = await db.prepare('INSERT INTO order_items (order_id,product_id,quantity,price) VALUES (?,?,?,?)');
    for (const it of items) {
      await stmt.run(orderId, it.product_id, it.quantity, it.price);
    }
    await stmt.finalize();
    res.json({ orderId, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  const db = req.db;
  const order = await db.get('SELECT * FROM orders WHERE id = ?', req.params.id);
  if (!order) return res.status(404).json({ error: 'not found' });
  const items = await db.all('SELECT * FROM order_items WHERE order_id = ?', req.params.id);
  res.json({ order, items });
});

module.exports = router;
