const { validationResult } = require('express-validator');

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array().map(e => ({ field: e.path, message: e.msg })) });
  next();
};

const errorHandler = (err, req, res, next) => {
  console.error('[ERROR]', err.message);
  res.status(err.statusCode || 500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message,
  });
};

module.exports = { validateRequest, errorHandler };
