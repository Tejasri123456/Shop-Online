require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    await connectDB();

    // Check if admin user already exists
    const adminExists = await User.findOne({ email: 'admin@shopez.com' });
    if (adminExists) {
      console.log('Admin user already exists.');
      mongoose.connection.close();
      process.exit(0);
    }

    // Create admin user (password is automatically hashed by model pre-save hook)
    await User.create({
      name: 'ShopEZ Admin',
      email: 'admin@shopez.com',
      password: 'adminpassword123',
      role: 'admin',
    });

    console.log('Admin user seeded successfully!');
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Admin seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();
