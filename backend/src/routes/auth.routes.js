const express  = require('express');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const { body } = require('express-validator');
const pool     = require('../config/db');
const { validateRequest } = require('../middleware/errorHandler');

const router = express.Router();

const signToken = (id, email, role) =>
  jwt.sign({ id, email, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// POST /api/auth/register
router.post('/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { name, email, password } = req.body;

      const exists = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
      if (exists.rows.length) return res.status(400).json({ error: 'Email already registered' });

      const hashed = await bcrypt.hash(password, 12);
      const result = await pool.query(
        'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, role',
        [name, email, hashed]
      );
      const user  = result.rows[0];
      const token = signToken(user.id, user.email, user.role);

      res.status(201).json({ success: true, token, user });
    } catch (err) { next(err); }
  }
);

// POST /api/auth/login
router.post('/login',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { email, password } = req.body;

      const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
      const user   = result.rows[0];
      if (!user) return res.status(401).json({ error: 'Invalid email or password' });

      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ error: 'Invalid email or password' });

      const token = signToken(user.id, user.email, user.role);
      const { password: _, ...safeUser } = user;

      res.json({ success: true, token, user: safeUser });
    } catch (err) { next(err); }
  }
);

module.exports = router;
