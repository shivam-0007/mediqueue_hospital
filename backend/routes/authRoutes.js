// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');

// Register new staff
router.post('/register', register);

// Login
router.post('/login', login);

// Protected route example
router.get('/profile', protect, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

module.exports = router;
