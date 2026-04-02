const express = require('express');
const pool    = require('../config/db');

const router = express.Router();

// POST /api/cart/validate — validate cart items against live stock/prices
router.post('/validate', async (req, res, next) => {
  try {
    const { items } = req.body; // [{ productId, quantity }]
    if (!items || !items.length)
      return res.status(400).json({ error: 'No items to validate' });

    const ids = items.map(i => i.productId);
    const result = await pool.query(
      'SELECT id, name, price, stock, image_url FROM products WHERE id = ANY($1)',
      [ids]
    );

    const productMap = Object.fromEntries(result.rows.map(p => [p.id, p]));
    const validated  = items.map(item => {
      const product = productMap[item.productId];
      if (!product) return { ...item, valid: false, error: 'Product not found' };
      if (product.stock < item.quantity) return { ...item, valid: false, error: 'Insufficient stock', available: product.stock };
      return { ...item, valid: true, name: product.name, price: product.price, image_url: product.image_url };
    });

    const total = validated
      .filter(i => i.valid)
      .reduce((sum, i) => sum + i.price * i.quantity, 0);

    res.json({ success: true, data: { items: validated, total } });
  } catch (err) { next(err); }
});

module.exports = router;
