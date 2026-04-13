// // backend/server.js
// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const http = require('http');
// const socketIO = require('socket.io');

// const app = express();
// const server = http.createServer(app);
// const io = socketIO(server, {
//   cors: { origin: process.env.FRONTEND_URL || "http://localhost:5173" }
// });

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Store io in app for controllers to use
// app.set('io', io);

// // Database Connection
// mongoose.connect(process.env.MONGO_URI).then(() => {
//   console.log("✅ MongoDB Connected Successfully!");
// }).catch(err => {
//   console.error("❌ MongoDB Connection Error:", err);
//   process.exit(1);
// });

// // Import Controllers
// const queueController = require('./controllers/queueController');
// console.log('✅ Queue Controller imported - All 10 functions loaded successfully');

// // Import Routes
// const authRoutes = require('./routes/authRoutes');
// const queueRoutes = require('./routes/queueRoutes');
// const staffRoutes = require('./routes/staffRoutes');

// // Use Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/queue', queueRoutes);
// app.use('/api/staff', staffRoutes);

// // Health Check
// app.get('/health', (req, res) => {
//   res.status(200).json({ status: 'OK', message: 'Server is running' });
// });

// // Socket.IO Event Listeners
// io.on('connection', (socket) => {
//   console.log('New client connected:', socket.id);

//   socket.on('disconnect', () => {
//     console.log('Client disconnected:', socket.id);
//   });

//   // Listen for queue updates
//   socket.on('queue_update', (data) => {
//     io.emit('queue_updated', data);
//   });

//   // Listen for broadcast messages
//   socket.on('broadcast_message', (data) => {
//     io.emit('broadcast_alert', data);
//   });
// });

// // Start Server
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });

// backend/server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
// Create an HTTP server so both Express and Socket.IO can share the same port
const server = http.createServer(app); 

// Initialize Socket.IO with CORS settings (crucial for local development with React)
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Assuming you use Vite for React
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ DB Connection Error:', err));

// Socket.IO Logic
io.on('connection', (socket) => {
  console.log(`🔌 A user connected: ${socket.id}`);

  // Example: Client joins a specific department's room to get focused updates
  socket.on('join_department', (department) => {
    socket.join(department);
    console.log(`User joined department room: ${department}`);
  });

  socket.on('disconnect', () => {
    console.log(`🛑 User disconnected: ${socket.id}`);
  });
});

// Pass the 'io' instance to your routes so your APIs can emit events
// app.use('/api/queue', require('./routes/queueRoutes')(io)); 

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});