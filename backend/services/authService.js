// Contains reusable business logic
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ========================================
// HELPER: GENERATE JWT TOKEN
// ========================================

const generateToken = (userId) => {
  return jwt.sign(
    {
      id: userId
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );
};


// ========================================
// HELPER: REMOVE PASSWORD FROM USER
// ========================================

const sanitizeUser = (user) => {
  const userObject = user.toObject();

  delete userObject.password;

  return userObject;
};


// ========================================
// REGISTER USER
// ========================================

const registerUser = async ({ name, email, password }) => {

  // 1. Check whether email already exists
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail
  });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  // 2. Hash password
  const salt = await bcrypt.genSalt(12);

  const hashedPassword = await bcrypt.hash(
    password,
    salt
  );

  // 3. Create user in MongoDB
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword
  });

  // 4. Generate JWT
  const token = generateToken(user._id);

  // 5. Return user and token
  return {
    user: sanitizeUser(user),
    token
  };
};


// ========================================
// LOGIN USER
// ========================================

const loginUser = async ({ email, password }) => {

  // 1. Find user using email
  // Explicitly include password because User.js uses select: false
  const user = await User.findOne({
    email: email.trim().toLowerCase()
  }).select("+password");

  // 2. Check whether user exists
  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // 3. Compare entered password with hashed password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // 4. Generate JWT
  const token = generateToken(user._id);

  // 5. Return user and token
  return {
    user: sanitizeUser(user),
    token
  };
};


// ========================================
// GET USER BY ID
// ========================================

const getUserById = async (userId) => {

  // Find user using MongoDB ID
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  // Return user without password
  return sanitizeUser(user);
};


// ========================================
// EXPORT AUTH SERVICES
// ========================================

module.exports = {
  registerUser,
  loginUser,
  getUserById
};