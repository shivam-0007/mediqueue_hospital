// backend/seedAdmin.js
// DB setup - Database seeding script for initial admin and staff users
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user');

const seedAdmin = async () => {
  try {
    // 1. Connect to the database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected for Seeding');

    // 2. Check if an admin already exists to prevent duplicates
    const existingAdmin = await User.findOne({ email: 'admin@smartqueue.com' });
    if (existingAdmin) {
      console.log('⚠️ Admin already exists!');
    } else {
      // 3. Securely hash the password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);

      // 4. Create the admin user
      const adminUser = new User({
        name: 'Super Admin',
        email: 'admin@smartqueue.com',
        password: hashedPassword,
        role: 'admin',
        department: 'Billing'
      });

      await adminUser.save();
      console.log('🎉 Admin user created successfully!');
      console.log('Email: admin@smartqueue.com | Password: admin123');
    }

    // 5. Create sample staff users if they don't exist
    const staffData = [
      { name: 'Dr. Raj Kumar', email: 'dr.raj@smartqueue.com', dept: 'General OPD', password: 'doctor123' },
      { name: 'Dr. Priya Singh', email: 'dr.priya@smartqueue.com', dept: 'Cardiology', password: 'doctor123' },
      { name: 'Dr. Arun Patel', email: 'dr.arun@smartqueue.com', dept: 'Orthopaedics', password: 'doctor123' },
      { name: 'Dr. Neha Sharma', email: 'dr.neha@smartqueue.com', dept: 'Paediatrics', password: 'doctor123' },
      { name: 'Dr. Vikram Desai', email: 'dr.vikram@smartqueue.com', dept: 'ENT', password: 'doctor123' },
    ];

    const salt = await bcrypt.genSalt(10);
    let staffCreated = 0;

    for (const sd of staffData) {
      const existingStaff = await User.findOne({ email: sd.email });
      if (!existingStaff) {
        // DB setup - Hash password and save staff user to database
        const hashedPassword = await bcrypt.hash(sd.password, salt);
        const staffUser = new User({
          name: sd.name,
          email: sd.email,
          password: hashedPassword,
          role: 'doctor',
          department: sd.dept
        });
        await staffUser.save();
        staffCreated++;
      }
    }

    if (staffCreated > 0) {
      console.log(`🎉 Created ${staffCreated} staff members successfully!`);
    } else {
      console.log('⚠️ Staff members already exist!');
    }
    
    // 6. Disconnect and exit
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedAdmin();
