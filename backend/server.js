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
const cors = require('cors');
require('dotenv').config();

const app = express();
// Create an HTTP server so both Express and Socket.IO can share the same port
const server = http.createServer(app); 

// Initialize Socket.IO with CORS settings (crucial for local development with React)
const io = new Server(server, {
  cors: {
    // Allow the standard Vite ports
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"], 
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

// Middleware
// 2. Update Express CORS
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
  credentials: true
}));
app.use(express.json());

// MongoDB Connection (non-blocking - server will start even if MongoDB is down)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully!'))
  .catch(err => {
    console.warn('⚠️ MongoDB Connection Warning (Server will continue with in-memory data):', err.message);
    console.log('💡 Broadcasts and other features will work, but data will be lost on restart');
  });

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

// Import Routes
const authRoutes = require('./routes/authRoutes');
const queueRoutes = require('./routes/queueRoutes');
const staffRoutes = require('./routes/staffRoutes');
const broadcastRoutes = require('./routes/broadcastRoutes');

// Set io in app for controllers to use
app.set('io', io);

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/queue', queueRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/broadcast', broadcastRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

const DEFAULT_PORT = parseInt(process.env.PORT) || 5000;

// Try to listen on the default port, or fallback to a different port
let PORT = DEFAULT_PORT;
const tryListen = (port) => {
  const numPort = parseInt(port);
  server
    .listen(numPort, () => {
      console.log(`🚀 Server running on port ${numPort}`);
    })
    .once('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        const nextPort = numPort + 1;
        console.warn(`⚠️ Port ${numPort} is in use, trying port ${nextPort}...`);
        PORT = nextPort;
        server.removeAllListeners('error');
        tryListen(nextPort);
      } else {
        console.error('Server error:', err);
        process.exit(1);
      }
    });
};

tryListen(PORT);