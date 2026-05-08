// backend/controllers/queueController.js
const mockDB = require('../db/mockDatabase');
const { smsAlert } = require('../utils/smsService');
const Patient = require('../models/Patient');

// Priority order mapping
const priorityOrder = { critical: 0, urgent: 1, normal: 2 };

// ================= REGISTER PATIENT =================
exports.registerPatient = async (req, res) => {
  try {
    const { name, age, token, department, phone, priority } = req.body;
    
    if (!name || !token || !department) {
      return res.status(400).json({ success: false, message: "Name, token, and department are required" });
    }

    const patient = new Patient({
      name,
      age: age || null,
      token,
      department,
      phone,
      priority: priority || 'normal',
      status: 'waiting',
      arrivedAt: new Date()
    });

    await patient.save();

    // Send SMS if phone is provided
    if (phone) {
      const smsMessage = `Your token for ${department} is ${token}. Approximate wait time: 15-20 minutes. - MediQueue`;
      await smsAlert(phone, smsMessage);
    }

    const io = req.app.get('io');
    // FIXED: Frontend expects the raw patient object for 'patient_added'
    if (io) io.emit('patient_added', patient);

    res.status(201).json({ success: true, patient, sms_sent: !!phone });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ success: false, message: "Error registering patient" });
  }
};

// ================= CALL NEXT PATIENT =================
exports.callNextPatient = async (req, res) => {
  try {
    // FIXED: Frontend sends 'dept', but fallback to 'department' just in case
    const targetDept = req.body.dept || req.body.department;

    if (!targetDept) {
      return res.status(400).json({ success: false, message: "Department is required" });
    }

    const queue = await Patient.find({ status: 'waiting', department: targetDept })
      .sort({ priority: 1, createdAt: 1 });
    
    if (!queue.length) {
      return res.status(404).json({ success: false, message: "No patients in queue" });
    }

    const patient = queue[0];
    patient.status = 'called';
    patient.calledAt = new Date();
    
    // Optional: If your schema supports it, save the counterId that called the patient
    if (req.body.counterId) {
      patient.counterId = req.body.counterId;
    }

    await patient.save();

    const io = req.app.get('io');
    // FIXED: Frontend explicitly expects { patientId } to remove them from the Live Queue UI
    if (io) io.emit('patient_called', { patientId: patient._id });

    res.status(200).json({ success: true, patient });
  } catch (error) {
    console.error("Error calling patient:", error);
    res.status(500).json({ success: false, message: "Error calling patient" });
  }
};

// ================= CALL SPECIFIC PATIENT =================
exports.callSpecificPatient = async (req, res) => {
  try {
    const updateData = { status: 'called', calledAt: new Date() };
    
    // Capture counterId if sent from frontend
    if (req.body.counterId) updateData.counterId = req.body.counterId;

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!patient) return res.status(404).json({ success: false, message: "Patient not found" });

    const io = req.app.get('io');
    // FIXED: Frontend expects { patientId }
    if (io) io.emit('patient_called', { patientId: patient._id });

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
    // Telling frontend to re-fetch the queue to get new sorted order
    if (io) io.emit('queue_updated');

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
    if (io) io.emit('queue_updated');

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
    // FIXED: Frontend expects { patientId } to instantly animate the removal
    if (io) io.emit('patient_removed', { patientId: id });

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

    // Calculate hourly data
    const hourly = [];
    for (let h = 8; h < 18; h++) {
      const hourStart = new Date(today);
      hourStart.setHours(h, 0, 0, 0);
      const hourEnd = new Date(today);
      hourEnd.setHours(h + 1, 0, 0, 0);

      const arrivals = await Patient.countDocuments({
        createdAt: { $gte: hourStart, $lt: hourEnd }
      });
      const served = await Patient.countDocuments({
        status: 'completed',
        completedAt: { $gte: hourStart, $lt: hourEnd }
      });

      hourly.push({
        h: `${h}h`,
        arr: arrivals,
        srvd: served
      });
    }

    // Calculate department load
    const departments = ['General OPD', 'Cardiology', 'Orthopaedics', 'Paediatrics', 'ENT', 'Neurology', 'Dermatology', 'Radiology'];
    const deptLoad = [];
    for (const dept of departments) {
      const total = await Patient.countDocuments({ department: dept });
      const waitingDept = await Patient.countDocuments({ department: dept, status: 'waiting' });
      const load = total > 0 ? Math.round((waitingDept / total) * 100) : 0;
      deptLoad.push({ d: dept, v: load });
    }

    // Peak hour
    const peakHour = hourly.length > 0 
      ? hourly.reduce((max, h) => h.arr > max.arr ? h : max).h 
      : '—';

    // Efficiency
    const efficiency = completed > 0 
      ? Math.round((completed / (completed + waiting + called)) * 100) + '%'
      : '—';

    res.status(200).json({
      success: true,
      served: completed,
      avgWait: Math.round(avgWaitTime) + ' min',
      peakHour,
      efficiency,
      waiting,
      called,
      throughput: completed,
      hourly,
      deptLoad
    });
  } catch (error) {
    console.error("Error fetching analytics:", error);
    res.status(500).json({ success: false, message: "Error fetching analytics" });
  }
};

// ================= CHECK TOKEN STATUS =================
exports.checkTokenStatus = async (req, res) => {
  try {
    const { token } = req.query; // Expecting /api/queue/check?token=N-270

    if (!token) {
      return res.status(400).json({ success: false, message: "Token is required" });
    }

    // Find the patient by the token string
    const patient = await Patient.findOne({ 
      token: token.trim().toUpperCase() 
    });

    if (!patient) {
      return res.status(404).json({ success: false, message: "Token not found. Please verify and try again." });
    }

    // Calculate position: Count waiting patients in the same department 
    // who were registered before this patient.
    const position = await Patient.countDocuments({
      department: patient.department,
      status: 'waiting',
      createdAt: { $lt: patient.createdAt }
    }) + 1;

    res.status(200).json({
      success: true,
      patient: {
        _id: patient._id,
        name: patient.name,
        token: patient.token,
        department: patient.department,
        status: patient.status,
        priority: patient.priority,
        age: patient.age,
        phone: patient.phone,
        calledAt: patient.calledAt
      },
      position: patient.status === 'called' ? 0 : position
    });

  } catch (error) {
    console.error("Check Status Error:", error);
    res.status(500).json({ success: false, message: "Server error while checking status" });
  }
};