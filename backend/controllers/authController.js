// // backend/controllers/authController.js
// const User = require('../models/user');
// const Token = require('../models/token');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// // Debug helper function
// const logDebug = (label, data) => {
//   console.log(`[${label}]`, JSON.stringify(data, null, 2));
// };

// // ==========================================
// // DB setup - REGISTER NEW STAFF
// // ==========================================
// exports.register = async (req, res) => {
//   try {
//     let { name, email, password, role, department } = req.body;

//     // Normalize email to lowercase
//     email = email.toLowerCase().trim();

//     // Validate required fields
//     if (!name || !email || !password || !department) {
//       console.log('❌ Validation failed:', { name: !!name, email: !!email, password: !!password, department: !!department });
//       return res.status(400).json({ 
//         success: false, 
//         message: "Name, Email, Password, and Department are required" 
//       });
//     }

//     // Check if user already exists
//     let user = await User.findOne({ email });
//     if (user) {
//       console.log('❌ User already exists:', email);
//       return res.status(400).json({ success: false, message: "User already exists with this email" });
//     }

//     // Hash password
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);
//     console.log('✓ Password hashed successfully');

//     // Create new user
//     user = new User({
//       name,
//       email,
//       password: hashedPassword,
//       role: role || 'staff',
//       department
//     });

//     // Save to database
//     await user.save();
//     console.log('✓ User saved successfully:', { id: user._id, email: user.email });

//     res.status(201).json({
//       success: true,
//       message: "Staff member registered successfully",
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         department: user.department
//       }
//     });

//   } catch (error) {
//     console.error("❌ Registration Error:", error.message);
//     res.status(500).json({ success: false, message: "Server Error during registration", error: error.message });
//   }
// };

// // ==========================================
// // DB setup - REGISTER NEW ADMIN
// // ==========================================
// exports.registerAdmin = async (req, res) => {
//   try {
//     let { name, email, password, department } = req.body;

//     // Normalize email to lowercase
//     email = email.toLowerCase().trim();

//     // Validate required fields
//     if (!name || !email || !password || !department) {
//       return res.status(400).json({ 
//         success: false, 
//         message: "Name, Email, Password, and Department are required" 
//       });
//     }

//     let user = await User.findOne({ email });
//     if (user) {
//       return res.status(400).json({ success: false, message: "User already exists with this email" });
//     }

//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     // DB setup - Create admin user in database with admin role
//     user = new User({
//       name,
//       email,
//       password: hashedPassword,
//       role: 'admin',
//       department
//     });

//     await user.save();
//     console.log('✓ Admin user saved successfully:', { id: user._id, email: user.email });

//     res.status(201).json({
//       success: true,
//       message: "Admin registered successfully",
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         department: user.department
//       }
//     });

//   } catch (error) {
//     console.error("❌ Admin Registration Error:", error.message);
//     res.status(500).json({ success: false, message: "Server Error during admin registration", error: error.message });
//   }
// };

// // ==========================================
// // DB setup - REGISTER NEW STAFF (Dedicated endpoint)
// // ==========================================
// exports.registerStaff = async (req, res) => {
//   try {
//     let { name, email, password, department } = req.body;

//     // Normalize email to lowercase
//     email = email.toLowerCase().trim();

//     // Validate required fields
//     if (!name || !email || !password || !department) {
//       return res.status(400).json({ 
//         success: false, 
//         message: "Name, Email, Password, and Department are required" 
//       });
//     }

//     let user = await User.findOne({ email });
//     if (user) {
//       return res.status(400).json({ success: false, message: "User already exists with this email" });
//     }

//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     // DB setup - Create staff user in database with staff role
//     user = new User({
//       name,
//       email,
//       password: hashedPassword,
//       role: 'staff',
//       department
//     });

//     await user.save();
//     console.log('✓ Staff user saved successfully:', { id: user._id, email: user.email });

//     res.status(201).json({
//       success: true,
//       message: "Staff member registered successfully",
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         department: user.department
//       }
//     });

//   } catch (error) {
//     console.error("❌ Staff Registration Error:", error.message);
//     res.status(500).json({ success: false, message: "Server Error during staff registration", error: error.message });
//   }
// };


// exports.login = async (req, res) => {
//   try {
//     let { email, password } = req.body;

//     // Normalize email to lowercase
//     email = email.toLowerCase().trim();

//     console.log('🔍 Login attempt for email:', email);

//     // Find user in database
//     const user = await User.findOne({ email });
//     if (!user) {
//       console.log('❌ User not found in database:', email);
//       return res.status(401).json({ success: false, message: "Invalid credentials" });
//     }

//     console.log('✓ User found:', { id: user._id, email: user.email });

//     // Compare passwords
//     console.log('🔐 Comparing passwords...');
//     console.log('  Stored hash exists:', !!user.password);
//     console.log('  Password provided:', !!password);

//     const isMatch = await bcrypt.compare(password, user.password);
    
//     if (!isMatch) {
//       console.log('❌ Password mismatch');
//       return res.status(401).json({ success: false, message: "Invalid credentials" });
//     }

//     console.log('✓ Password matched!');

//     // Verify JWT_SECRET exists
//     if (!process.env.JWT_SECRET) {
//       console.error('❌ JWT_SECRET not set in environment variables');
//       return res.status(500).json({ success: false, message: "Server configuration error" });
//     }

//     // Generate JWT token
//     const token = jwt.sign(
//       { id: user._id, role: user.role, department: user.department },
//       process.env.JWT_SECRET,
//       { expiresIn: '12h' }
//     );

//     console.log('✓ Login successful for:', email);

//     res.status(200).json({
//       success: true,
//       token,
//       user: { 
//         id: user._id, 
//         name: user.name, 
//         email: user.email,
//         role: user.role, 
//         department: user.department 
//       }
//     });

//   } catch (error) {
//     console.error("❌ Login Error:", error.message);
//     res.status(500).json({ success: false, message: "Server Error", error: error.message });
//   }
// };

// // ==========================================
// // DB setup - GENERATE CLIENT TOKEN (For patient/client portal)
// // ==========================================
// exports.generateToken = async (req, res) => {
//   try {
//     const { fullName, age, phoneNumber, department } = req.body;

//     // Validate required fields
//     if (!fullName || !phoneNumber || !department) {
//       return res.status(400).json({ 
//         success: false, 
//         message: "Full Name, Phone Number, and Department are required" 
//       });
//     }

//     // DB setup - Generate unique token number for the queue
//     const tokenCount = await Token.countDocuments({ department });
//     const tokenNumber = tokenCount + 1;

//     // DB setup - Create new token record in database
//     const newToken = new Token({
//       tokenNumber,
//       department,
//       phoneNumber,
//       estimatedWaitTime: 15, // Default 15 minutes wait time
//       status: 'waiting'
//     });

//     await newToken.save();

//     res.status(201).json({
//       success: true,
//       message: "Token generated successfully",
//       token: {
//         id: newToken._id,
//         tokenNumber: newToken.tokenNumber,
//         department: newToken.department,
//         phoneNumber: newToken.phoneNumber,
//         estimatedWaitTime: newToken.estimatedWaitTime,
//         status: newToken.status,
//         createdAt: newToken.createdAt
//       }
//     });

//   } catch (error) {
//     console.error("Token Generation Error:", error);
//     res.status(500).json({ success: false, message: "Server Error during token generation" });
//   }
// };

// // ==========================================
// // DEBUG ENDPOINT - Get all users (REMOVE IN PRODUCTION)
// // ==========================================
// exports.getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find({}).select('-password');
//     console.log('📋 All users in database:', users.length);
//     res.status(200).json({
//       success: true,
//       count: users.length,
//       users
//     });
//   } catch (error) {
//     console.error("❌ Error fetching users:", error);
//     res.status(500).json({ success: false, message: "Error fetching users", error: error.message });
//   }
// };



const User = require('../models/user');
const Token = require('../models/token'); // Ensure you have this model
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Helper for JWT (Internal use only)
const signToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, department: user.department },
    process.env.JWT_SECRET,
    { expiresIn: '12h' }
  );
};

// --- REGISTER STAFF ---
exports.register = async (req, res) => {
  try {
    let { name, email, password, role, department } = req.body;
    if (!name || !email || !password || !department) {
      return res.status(400).json({ success: false, message: "Required fields missing" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role: role || 'staff',
      department
    });

    await user.save();
    res.status(201).json({ success: true, message: "Staff registered successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// --- REGISTER ADMIN ---
exports.registerAdmin = async (req, res) => {
  req.body.role = 'admin'; // Force role to admin
  return exports.register(req, res);
};

// --- REGISTER STAFF (Dedicated) ---
exports.registerStaff = async (req, res) => {
  req.body.role = 'staff'; // Force role to staff
  return exports.register(req, res);
};

// --- LOGIN (The fix for your original error) ---
exports.login = async (req, res) => {
  try {
    let { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password required" });
    }

    // We use .select('+password') because it's hidden in the User Model
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = signToken(user);
    res.status(200).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, role: user.role, department: user.department }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// --- GENERATE CLIENT TOKEN (Queue Logic) ---
exports.generateToken = async (req, res) => {
  try {
    const { fullName, phoneNumber, department } = req.body;
    if (!fullName || !phoneNumber || !department) {
      return res.status(400).json({ success: false, message: "Full Name, Phone, and Dept required" });
    }

    const tokenCount = await Token.countDocuments({ department });
    const newToken = new Token({
      tokenNumber: tokenCount + 1,
      department,
      phoneNumber,
      status: 'waiting'
    });

    await newToken.save();
    res.status(201).json({ success: true, token: newToken });
  } catch (error) {
    res.status(500).json({ success: false, message: "Queue token generation failed" });
  }
};

// --- DEBUG: GET ALL USERS ---
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json({ success: true, count: users.length, users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};