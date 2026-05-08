// // // backend/models/User.js
// // const mongoose = require('mongoose');

// // const UserSchema = new mongoose.Schema({
// //   name: {
// //     type: String,
// //     required: true
// //   },
// //   email: {
// //     type: String,
// //     required: true,
// //     unique: true
// //   },
// //   password: {
// //     type: String,
// //     required: true
// //   },
// //   role: {
// //     type: String,
// //     enum: ['admin', 'staff', 'doctor'],
// //     default: 'staff'
// //   },
// //   department: {
// //     type: String,
// //     default: null
// //   },
// //   status: {
// //     type: String,
// //     enum: ['available', 'busy', 'break', 'offline'],
// //     default: 'available'
// //   },
// //   seen: {
// //     type: Number,
// //     default: 0
// //   },
// //   createdAt: {
// //     type: Date,
// //     default: Date.now
// //   }
// // });

// // module.exports = mongoose.model('User', UserSchema);
// // backend/models/User.js
// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   role: { type: String, enum: ['admin', 'staff'], default: 'staff' },
//   department: { type: String, required: true } // e.g., 'Billing', 'Doctor A'
// }, { timestamps: true });

// module.exports = mongoose.model('User', userSchema);


const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true, // Automatically saves email as lowercase
    trim: true 
  },
  password: { 
    type: String, 
    required: true,
    select: false // Hide password by default for security
  },
  role: { 
    type: String, 
    enum: ['admin', 'staff', 'doctor'], 
    default: 'staff' 
  },
  department: { 
    type: String,
    default: 'General OPD'
  },
  status: {
    type: String,
    enum: ['available', 'busy', 'break', 'offline'],
    default: 'available'
  },
  seen: {
    type: Number,
    default: 0
  },
  startTime: {
    type: String,
    default: '09:00 AM'
  },
  endTime: {
    type: String,
    default: '05:00 PM'
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);