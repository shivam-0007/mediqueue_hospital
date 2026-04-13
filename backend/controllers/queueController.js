// backend/controllers/queueController.js
const mockDB = require('../db/mockDatabase');
const { smsAlert } = require('../utils/smsService');

// Priority order mapping
const priorityOrder = { critical: 0, urgent: 1, normal: 2 };

// ================= REGISTER PATIENT =================
exports.registerPatient = async (req, res) => {
  try {
    const { name, token, department, phone, priority } = req.body;
    
    const patient = new Patient({
      name,
      token,
      department,
      phone,
      priority: priority || 'normal',
      status: 'waiting'
    });

    await patient.save();
    const io = req.app.get('io');
    if (io) io.emit('queue_updated', { action: 'patient_added', patient });

    res.status(201).json({ success: true, patient });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ success: false, message: "Error registering patient" });
  }
};

// ================= CALL NEXT PATIENT =================
exports.callNextPatient = async (req, res) => {
  try {
    const queue = await Patient.find({ status: 'waiting', department: req.body.department })
      .sort({ priority: 1, createdAt: 1 });
    
    if (!queue.length) {
      return res.status(404).json({ success: false, message: "No patients in queue" });
    }

    const patient = queue[0];
    patient.status = 'called';
    patient.calledAt = new Date();
    await patient.save();

    const io = req.app.get('io');
    if (io) io.emit('patient_called', { token: patient.token, department: patient.department });

    res.status(200).json({ success: true, patient });
  } catch (error) {
    console.error("Error calling patient:", error);
    res.status(500).json({ success: false, message: "Error calling patient" });
  }
};

// ================= CALL SPECIFIC PATIENT =================
exports.callSpecificPatient = async (req, res) => {
  try {
    const patient = await Patient.findbyIdAndUpdate(
      req.params.id,
      { status: 'called', calledAt: new Date() },
      { new: true }
    );

    if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });

    const io = req.app.get('io');
    if (io) io.emit('patient_called', { token: patient.token, department: patient.department });

    res.status(200).json({ success: true, patient });
  } catch (error) {
    console.error("Error calling patient:", error);
    res.status(500).json({ success: false, message: "Error calling patient" });
  }
};

// ================= GET QUEUE STATUS =================
exports.getQueueStatus = async (req, res) => {
  try {
    const { department } = req.params;
    const queue = await Patient.find({ department, status: { $in: ['waiting', 'called'] } })
      .sort({ priority: 1, createdAt: 1 });

    res.status(200).json({ success: true, queue });
  } catch (error) {
    console.error("Error fetching queue:", error);
    res.status(500).json({ success: false, message: "Error fetching queue" });
  }
};

// ================= GET PATIENT HISTORY =================
exports.getPatientHistory = async (req, res) => {
  try {
    const { department } = req.params;
    const history = await Patient.find({ department, status: 'completed' })
      .sort({ completedAt: -1 })
      .limit(20);

    res.status(200).json({ success: true, history });
  } catch (error) {
    console.error("Error fetching history:", error);
    res.status(500).json({ success: false, message: "Error fetching history" });
  }
};

// ================= GET LIVE QUEUE =================
exports.getLiveQueue = async (req, res) => {
  try {
    const queue = await Patient.find({ status: { $in: ['waiting', 'called'] } })
      .sort({ priority: 1, createdAt: 1 });

    res.status(200).json({ success: true, queue });
  } catch (error) {
    console.error("Error fetching live queue:", error);
    res.status(500).json({ success: false, message: "Error fetching live queue" });
  }
};

// ================= UPDATE PATIENT PRIORITY =================
exports.updatePatientPriority = async (req, res) => {
  try {
    const { id } = req.params;
    const { priority } = req.body;

    const patient = await Patient.findByIdAndUpdate(id, { priority }, { new: true });
    if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });

    const io = req.app.get('io');
    if (io) io.emit('queue_updated', { action: 'priority_changed', patient });

    res.status(200).json({ success: true, patient });
  } catch (error) {
    console.error("Error updating priority:", error);
    res.status(500).json({ success: false, message: "Error updating priority" });
  }
};

// ================= COMPLETE PATIENT =================
exports.completePatient = async (req, res) => {
  try {
    const { id } = req.params;

    const patient = await Patient.findByIdAndUpdate(
      id,
      { status: 'completed', completedAt: new Date() },
      { new: true }
    );

    if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });

    const io = req.app.get('io');
    if (io) io.emit('queue_updated', { action: 'patient_completed', patient });

    res.status(200).json({ success: true, patient });
  } catch (error) {
    console.error("Error completing patient:", error);
    res.status(500).json({ success: false, message: "Error completing patient" });
  }
};

// ================= REMOVE PATIENT =================
exports.removePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findByIdAndDelete(id);

    if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });

    const io = req.app.get('io');
    if (io) io.emit('queue_updated', { action: 'patient_removed', patientId: id });

    res.status(200).json({ success: true, message: "Patient removed" });
  } catch (error) {
    console.error("Error removing patient:", error);
    res.status(500).json({ success: false, message: "Error removing patient" });
  }
};

// ================= GET ANALYTICS =================
exports.getAnalytics = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const completed = await Patient.countDocuments({ status: 'completed', completedAt: { $gte: today } });
    const waiting = await Patient.countDocuments({ status: 'waiting' });
    const called = await Patient.countDocuments({ status: 'called' });

    const completedPatients = await Patient.find({ status: 'completed', completedAt: { $gte: today } });
    const avgWaitTime = completedPatients.length > 0
      ? completedPatients.reduce((sum, p) => sum + (p.completedAt - p.createdAt), 0) / completedPatients.length / 60000
      : 0;

    res.status(200).json({
      success: true,
      served: completed,
      waiting,
      called,
      avgWaitTime: Math.round(avgWaitTime),
      throughput: completed
    });
  } catch (error) {
    console.error("Error fetching analytics:", error);
    res.status(500).json({ success: false, message: "Error fetching analytics" });
  }
};
