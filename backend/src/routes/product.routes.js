const express = require('express');
const pool    = require('../config/db');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/products — list with optional filters
router.get('/', async (req, res, next) => {
  try {
    const { category, minPrice, maxPrice, search, page = 1, limit = 12 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const params = [];
    const conditions = [];

    if (category)  { params.push(category);  conditions.push(`c.name ILIKE $${params.length}`); }
    if (minPrice)  { params.push(minPrice);   conditions.push(`p.price >= $${params.length}`); }
    if (maxPrice)  { params.push(maxPrice);   conditions.push(`p.price <= $${params.length}`); }
    if (search)    { params.push(`%${search}%`); conditions.push(`p.name ILIKE $${params.length}`); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    // Uses index idx_products_category and idx_products_price
    const query = `
      SELECT p.id, p.name, p.description, p.price, p.stock, p.image_url,
             c.name AS category
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      ${where}
      ORDER BY p.created_at DESC
      LIMIT $${params.length + 1} OFFSET $${params.length + 2}
    `;
    params.push(parseInt(limit), offset);

    const [products, countResult] = await Promise.all([
      pool.query(query, params),
      pool.query(`SELECT COUNT(*) FROM products p LEFT JOIN categories c ON p.category_id = c.id ${where}`,
        params.slice(0, -2)),
    ]);

    res.json({
      success: true,
      data: products.rows,
      pagination: {
        total: parseInt(countResult.rows[0].count),
        page: parseInt(page),
        limit: parseInt(limit),
      },
    });
  } catch (err) { next(err); }
});

// GET /api/products/:id
router.get('/:id', async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name AS category FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = $1`,
      [req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Product not found' });
    res.json({ success: true, data: result.rows[0] });
  } catch (err) { next(err); }
});

// GET /api/products/categories/all
router.get('/categories/all', async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY name');
    res.json({ success: true, data: result.rows });
  } catch (err) { next(err); }
});

module.exports = router;
