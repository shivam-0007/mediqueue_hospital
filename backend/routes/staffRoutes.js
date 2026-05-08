// backend/routes/staffRoutes.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { getAllStaff, updateStaffStatus, getAvailableDoctors, createStaff, deleteStaff } = require('../controllers/staffController');

// Get all staff
router.get('/', protect, getAllStaff);

// Get available doctors for patients
router.get('/available', getAvailableDoctors);

// Create new staff member
router.post('/', protect, createStaff);

// Update staff status
router.put('/:id/status', protect, updateStaffStatus);

// Delete staff member
router.delete('/:id', protect, deleteStaff);

module.exports = router;
