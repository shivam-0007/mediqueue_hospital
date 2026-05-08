// testDB.js - Diagnostic script to test MongoDB connection and operations
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/user');
const bcrypt = require('bcryptjs');

const testDB = async () => {
  try {
    console.log('🔍 Testing MongoDB Connection...');
    console.log(`📍 Connecting to: ${process.env.MONGO_URI}`);
    
    // Step 1: Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected Successfully!');

    // Step 2: Check existing users
    console.log('\n📊 Checking existing users...');
    const users = await User.find();
    console.log(`📌 Total users in database: ${users.length}`);
    if (users.length > 0) {
      console.log('Users:', users);
    }

    // Step 3: Create test admin if not exists
    console.log('\n➕ Creating test admin user...');
    const existingAdmin = await User.findOne({ email: 'admin@smartqueue.com' });
    
    if (existingAdmin) {
      console.log('⚠️ Admin already exists!');
      console.log('Admin Details:', {
        name: existingAdmin.name,
        email: existingAdmin.email,
        role: existingAdmin.role,
        department: existingAdmin.department
      });
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);

      const adminUser = new User({
        name: 'Super Admin',
        email: 'admin@smartqueue.com',
        password: hashedPassword,
        role: 'admin',
        department: 'Administration'
      });

      await adminUser.save();
      console.log('🎉 Admin created successfully!');
      console.log('Email: admin@smartqueue.com | Password: admin123');
    }

    // Step 4: Create test staff if not exists
    console.log('\n➕ Creating test staff user...');
    const existingStaff = await User.findOne({ email: 'dr.test@smartqueue.com' });
    
    if (existingStaff) {
      console.log('⚠️ Staff already exists!');
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('doctor123', salt);

      const staffUser = new User({
        name: 'Dr. Test',
        email: 'dr.test@smartqueue.com',
        password: hashedPassword,
        role: 'staff',
        department: 'General OPD'
      });

      await staffUser.save();
      console.log('🎉 Staff created successfully!');
      console.log('Email: dr.test@smartqueue.com | Password: doctor123');
    }

    // Step 5: Verify all users
    console.log('\n📊 Final verification...');
    const allUsers = await User.find();
    console.log(`✅ Total users in database: ${allUsers.length}`);
    allUsers.forEach((user, index) => {
      console.log(`\n${index + 1}. ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Department: ${user.department}`);
    });

    console.log('\n✅ All tests completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

testDB();
