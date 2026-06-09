const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  const db = req.db;
  const products = await db.all('SELECT * FROM products');
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const db = req.db;
  const p = await db.get('SELECT * FROM products WHERE id = ?', req.params.id);
  if (!p) return res.status(404).json({ error: 'not found' });
  res.json(p);
});

module.exports = router;
