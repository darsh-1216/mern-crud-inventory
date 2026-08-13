const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const mongoose = require('mongoose');

const checkDbConnection = () => {
  if (mongoose.connection.readyState !== 1) {
    const error = new Error('Database connection is not active. Please ensure MongoDB is running.');
    error.statusCode = 503;
    throw error;
  }
};

const registerCustomer = async ({ name, email, password }) => {
  checkDbConnection();

  if (!name || !email || !password) {
    const error = new Error('Please provide name, email, and password');
    error.statusCode = 400;
    throw error;
  }

  const userExists = await User.findOne({ email: email.toLowerCase() });
  if (userExists) {
    const error = new Error('User already exists with this email');
    error.statusCode = 400;
    throw error;
  }

  // Force role to customer for public registration
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
    role: 'customer',
  });

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role),
  };
};

const loginUser = async ({ email, password }) => {
  checkDbConnection();

  if (!email || !password) {
    const error = new Error('Please provide email and password');
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (user && (await user.matchPassword(password))) {
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    };
  } else {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }
};

const getUserProfile = async (userId) => {
  checkDbConnection();

  const user = await User.findById(userId).select('-password');
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  return user;
};

// Seeder method to ensure at least one initial admin account exists for admin testing
const ensureAdminExists = async () => {
  if (mongoose.connection.readyState !== 1) return;

  try {
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
      const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
      
      const existingEmail = await User.findOne({ email: adminEmail });
      if (!existingEmail) {
        await User.create({
          name: 'System Admin',
          email: adminEmail,
          password: adminPassword,
          role: 'admin',
        });
        console.log(`Initial Admin user created with email: ${adminEmail}`);
      }
    }
  } catch (err) {
    console.error('Error ensuring admin exists:', err.message);
  }
};

module.exports = {
  registerCustomer,
  loginUser,
  getUserProfile,
  ensureAdminExists,
};
