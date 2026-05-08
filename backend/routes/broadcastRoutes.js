// backend/routes/broadcastRoutes.js
const express = require('express');
const router = express.Router();
const { sendBroadcast, getBroadcasts } = require('../controllers/broadcastController');

// Send broadcast message (no auth required for admin dashboard)
router.post('/', sendBroadcast);

// Get all broadcasts
router.get('/', getBroadcasts);

module.exports = router;
