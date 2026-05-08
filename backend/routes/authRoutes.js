// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, registerAdmin, registerStaff, login, generateToken, getAllUsers } = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');

// DB setup - Register new staff
router.post('/register', register);

// DB setup - Register new admin
router.post('/register-admin', registerAdmin);

// DB setup - Register new staff (dedicated endpoint)
router.post('/register-staff', registerStaff);

// DB setup - Login
router.post('/login', login);

// DB setup - Generate client token (for patient/client portal)
router.post('/generate-token', generateToken);

// DB setup - Protected route example
router.get('/profile', protect, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

// DEBUG - Get all users (REMOVE in production)
router.get('/debug/all-users', getAllUsers);

module.exports = router;
