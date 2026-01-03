const { body, validationResult } = require('express-validator');

const validateMessage = [
  body('name').notEmpty().trim().isLength({ min: 2, max: 255 }),
  body('email').isEmail().normalizeEmail(),
  body('subject').optional().trim().isLength({ max: 500 }),
  body('message').notEmpty().trim().isLength({ min: 10, max: 5000 }),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateMessage };