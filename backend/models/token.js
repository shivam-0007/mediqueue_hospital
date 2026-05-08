// // backend/models/token.js
// const mongoose = require('mongoose');

// const TokenSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   },
//   token: {
//     type: String,
//     required: true,
//     unique: true
//   },
//   expiresAt: {
//     type: Date,
//     required: true
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//     expires: 86400 // Auto-delete after 24 hours
//   }
// });

// module.exports = mongoose.model('Token', TokenSchema);

// DB setup - Token Model for Client Portal Queue Management
// backend/models/token.js
const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
  tokenNumber: { type: Number, required: true },
  department: { type: String, required: true },
  phoneNumber: { type: String }, // For SMS/WhatsApp alerts
  estimatedWaitTime: { type: Number }, // In minutes
  status: { 
    type: String, 
    enum: ['waiting', 'serving', 'completed', 'no-show'], 
    default: 'waiting' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Token', tokenSchema);