// backend/models/Patient.js
const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    default: null
  },
  token: {
    type: String,
    unique: true,
    required: true
  },
  phone: {
    type: String,
    default: null
  },
  department: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    enum: ['critical', 'urgent', 'normal'],
    default: 'normal'
  },
  status: {
    type: String,
    enum: ['waiting', 'called', 'completed', 'cancelled'],
    default: 'waiting'
  },
  serviceTime: {
    type: Number,
    default: 5 // in minutes
  },
  arrivedAt: {
    type: Date,
    default: Date.now
  },
  calledAt: {
    type: Date,
    default: null
  },
  completedAt: {
    type: Date,
    default: null
  }
});

module.exports = mongoose.model('Patient', PatientSchema);
