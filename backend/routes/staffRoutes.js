// backend/routes/staffRoutes.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { getAllStaff, updateStaffStatus } = require('../controllers/staffController');

// Get all staff
router.get('/', protect, getAllStaff);

// Update staff status
router.put('/:id/status', protect, updateStaffStatus);

module.exports = router;
