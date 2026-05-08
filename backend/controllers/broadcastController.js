// backend/controllers/broadcastController.js
const mockDB = require('../db/mockDatabase');

// In-memory store for broadcasts (or use a database)
let broadcasts = [];

// ================= SEND BROADCAST =================
const sendBroadcast = async (req, res) => {
  try {
    const { message, type, target } = req.body;

    if (!message || !type) {
      return res.status(400).json({ success: false, message: "Message and type are required" });
    }

    const broadcast = {
      _id: new Date().getTime().toString(),
      message,
      type,
      target: target || 'all',
      createdAt: new Date(),
      time: new Date().toLocaleTimeString('en-IN')
    };

    broadcasts.unshift(broadcast);
    broadcasts = broadcasts.slice(0, 50); // Keep only last 50

    // Emit via Socket.IO if available
    const io = req.app.get('io');
    if (io) {
      if (target === 'all') {
        io.emit('broadcast_alert', broadcast);
      } else {
        io.to(target).emit('broadcast_alert', broadcast);
      }
    }

    res.status(200).json({ success: true, ...broadcast });
  } catch (error) {
    console.error("Error sending broadcast:", error);
    res.status(500).json({ success: false, message: "Error sending broadcast" });
  }
};

// ================= GET BROADCASTS =================
const getBroadcasts = async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 50;
    res.status(200).json({ success: true, broadcasts: broadcasts.slice(0, limit) });
  } catch (error) {
    console.error("Error fetching broadcasts:", error);
    res.status(500).json({ success: false, message: "Error fetching broadcasts" });
  }
};

module.exports = { sendBroadcast, getBroadcasts };
