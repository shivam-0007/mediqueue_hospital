// backend/controllers/staffController.js
const mockDB = require('../db/mockDatabase');

// ================= GET ALL STAFF =================
const getAllStaff = async (req, res) => {
  try {
    const allUsers = await mockDB.getAllUsers();
    const staff = allUsers.filter(s => s.role === 'doctor' || s.role === 'staff');
    
    const formatted = staff.map(s => ({
      id: s._id,
      name: s.name,
      email: s.email,
      dept: s.department,
      status: s.status || 'available',
      seen: s.seen || 0
    }));

    res.status(200).json({ success: true, staff: formatted });
  } catch (error) {
    console.error("Error fetching staff:", error);
    res.status(500).json({ success: false, message: "Server Error" });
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

    const staff = await mockDB.updateUser(id, { status });

    if (!staff) {
      return res.status(404).json({ success: false, message: "Staff member not found" });
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('staff_status_changed', {
        staffId: id,
        status: status
      });
    }

    res.status(200).json({ success: true, staff });
  } catch (error) {
    console.error("Error updating staff status:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = { getAllStaff, updateStaffStatus };
