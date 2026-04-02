const express = require('express');
const pool    = require('../config/db');
const { protect } = require('../middleware/auth');

const router = express.Router();

// POST /api/orders — place an order
router.post('/', protect, async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { items } = req.body; // [{ productId, quantity }]
    if (!items || !items.length)
      return res.status(400).json({ error: 'Order must have at least one item' });

    await client.query('BEGIN');

    let total = 0;
    const enriched = [];

    for (const item of items) {
      const prod = await client.query(
        'SELECT id, name, price, stock FROM products WHERE id = $1 FOR UPDATE',
        [item.productId]
      );
      if (!prod.rows.length) throw Object.assign(new Error(`Product ${item.productId} not found`), { statusCode: 404 });
      const product = prod.rows[0];
      if (product.stock < item.quantity)
        throw Object.assign(new Error(`Insufficient stock for ${product.name}`), { statusCode: 400 });

      total += product.price * item.quantity;
      enriched.push({ ...item, price: product.price });

      // Deduct stock
      await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2',
        [item.quantity, item.productId]);
    }

    // Create order
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total_amount) VALUES ($1, $2) RETURNING *',
      [req.user.id, total]
    );
    const order = orderResult.rows[0];

    // Insert order items
    for (const item of enriched) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES ($1,$2,$3,$4)',
        [order.id, item.productId, item.quantity, item.price]
      );
    }

    await client.query('COMMIT');
    res.status(201).json({ success: true, data: { ...order, items: enriched } });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
});

// GET /api/orders/my — user's orders
router.get('/my', protect, async (req, res, next) => {
  try {
    const orders = await pool.query(
      `SELECT o.id, o.total_amount, o.status, o.created_at,
              json_agg(json_build_object(
                'product_id', oi.product_id, 'name', p.name,
                'quantity', oi.quantity, 'unit_price', oi.unit_price
              )) AS items
       FROM orders o
       JOIN order_items oi ON oi.order_id = o.id
       JOIN products p ON p.id = oi.product_id
       WHERE o.user_id = $1
       GROUP BY o.id ORDER BY o.created_at DESC`,
      [req.user.id]
    );
    res.json({ success: true, data: orders.rows });
  } catch (err) { next(err); }
});

module.exports = router;
