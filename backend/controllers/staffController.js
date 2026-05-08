// backend/controllers/staffController.js
const User = require('../models/user');

// Format staff member for API response
const formatStaff = (s) => ({
  id: s._id.toString(),
  _id: s._id.toString(),
  name: s.name,
  email: s.email,
  dept: s.department,
  department: s.department,
  status: s.status || 'available',
  seen: s.seen || 0,
  role: s.role,
  startTime: s.startTime || '09:00 AM',
  endTime: s.endTime || '05:00 PM'
});

// ================= GET ALL STAFF =================
const getAllStaff = async (req, res) => {
  try {
    const staff = await User.find({ role: { $in: ['doctor', 'staff'] } }).select('-password');
    const formatted = staff.map(formatStaff);
    res.status(200).json({ success: true, staff: formatted });
  } catch (error) {
    console.error("Error fetching staff:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ================= GET AVAILABLE DOCTORS (FOR PATIENTS) =================
const getAvailableDoctors = async (req, res) => {
  try {
    const department = req.query.dept || null;
    const query = { role: { $in: ['doctor', 'staff'] } };
    
    if (department) {
      query.department = department;
    }

    const staff = await User.find(query).select('-password');
    const formatted = staff.map(s => ({
      _id: s._id.toString(),
      id: s._id.toString(),
      name: s.name,
      department: s.department,
      dept: s.department,
      status: s.status || 'available',
      startTime: s.startTime || '09:00 AM',
      endTime: s.endTime || '05:00 PM',
      patients_today: s.seen || 0,
      isAvailable: s.status === 'available'
    }));

    res.status(200).json({ success: true, doctors: formatted });
  } catch (error) {
    console.error("Error fetching available doctors:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ================= CREATE STAFF =================
const createStaff = async (req, res) => {
  try {
    const { name, email, dept, department, role, password } = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: "Name and email are required" });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    const newStaff = new User({
      name,
      email,
      department: dept || department || 'General OPD',
      role: role || 'doctor',
      password: password || 'doctor123', // Use provided or default
      status: 'available',
      seen: 0
    });

    await newStaff.save();

    const io = req.app.get('io');
    if (io) {
      io.emit('staff_added', formatStaff(newStaff));
      io.emit('doctors_updated', { message: 'A new doctor has been added' });
    }

    res.status(201).json({ success: true, data: formatStaff(newStaff), staff: formatStaff(newStaff) });
  } catch (error) {
    console.error("Error creating staff:", error);
    res.status(500).json({ success: false, message: error.message || "Server Error" });
  }
};

// ================= UPDATE STAFF STATUS =================
const updateStaffStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['available', 'busy', 'break', 'offline'].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const staff = await User.findByIdAndUpdate(id, { status }, { new: true });

    if (!staff) {
      return res.status(404).json({ success: false, message: "Staff member not found" });
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('staff_status_changed', {
        staffId: id,
        status: status,
        name: staff.name,
        department: staff.department
      });
      io.emit('doctors_updated', { message: 'Doctor status updated' });
    }

    res.status(200).json({ success: true, staff: formatStaff(staff) });
  } catch (error) {
    console.error("Error updating staff status:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ================= DELETE STAFF =================
const deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;

    const staff = await User.findByIdAndDelete(id);

    if (!staff) {
      return res.status(404).json({ success: false, message: "Staff member not found" });
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('staff_removed', { staffId: id, name: staff.name });
      io.emit('doctors_updated', { message: 'A doctor has been removed' });
    }

    res.status(200).json({ success: true, message: "Staff member removed", staff: formatStaff(staff) });
  } catch (error) {
    console.error("Error deleting staff:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = { getAllStaff, updateStaffStatus, getAvailableDoctors, createStaff, deleteStaff };
