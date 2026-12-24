// Handles API requests and responses
const authService = require("../services/authService");

// ========================================
// REGISTER USER
// POST /api/auth/register
// ========================================
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Basic input validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required"
      });
    }

    // Call service layer
    const result = await authService.registerUser({
      name,
      email,
      password
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        user: result.user,
        token: result.token
      }
    });

  } catch (error) {
    next(error);
  }
};


// ========================================
// LOGIN USER
// POST /api/auth/login
// ========================================
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Basic input validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    // Call service layer
    const result = await authService.loginUser({
      email,
      password
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: result.user,
        token: result.token
      }
    });

  } catch (error) {
    next(error);
  }
};


// ========================================
// GET LOGGED-IN USER
// GET /api/auth/me
// ========================================
const getMe = async (req, res, next) => {
  try {
    // User information comes from authMiddleware
    const userId = req.user.id || req.user._id;

    const user = await authService.getUserById(userId);

    return res.status(200).json({
      success: true,
      message: "User details fetched successfully",
      data: {
        user
      }
    });

  } catch (error) {
    next(error);
  }
};


// ========================================
// EXPORT CONTROLLERS
// ========================================
module.exports = {
  register,
  login,
  getMe
};