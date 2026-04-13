// backend/routes/queueRoutes.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const {
  registerPatient,
  callNextPatient,
  callSpecificPatient,
  getQueueStatus,
  getPatientHistory,
  getLiveQueue,
  updatePatientPriority,
  completePatient,
  removePatient,
  getAnalytics
} = require('../controllers/queueController');

// Register new patient
router.post('/register', registerPatient);

// Call next patient in queue
router.post('/call-next', callNextPatient);

// Call specific patient
router.put('/call/:id', callSpecificPatient);

// Get queue status for department
router.get('/status/:department', getQueueStatus);

// Get patient history for department
router.get('/history/:department', getPatientHistory);

// Get live queue (all waiting and called patients)
router.get('/live', getLiveQueue);

// Update patient priority
router.put('/priority/:id', protect, updatePatientPriority);

// Mark patient as complete
router.put('/:id/complete', protect, completePatient);

// Remove patient from queue
router.delete('/:id', protect, removePatient);

// Get analytics
router.get('/analytics', getAnalytics);

module.exports = router;
