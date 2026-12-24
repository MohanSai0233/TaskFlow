// Defines API endpoints
const express = require("express");
const router = express.Router();

// Controllers
const {
  register,
  login,
  getMe
} = require("../controllers/authController");

// Middleware
const authMiddleware = require("../middleware/authMiddleware");
const validateMiddleware = require("../middleware/validateMiddleware");


// ========================================
// REGISTRATION VALIDATION
// ========================================

const validateRegister = validateMiddleware([

  (req) => {
    const { name } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return "Name is required";
    }

    if (name.trim().length < 2 || name.trim().length > 50) {
      return "Name must contain 2 to 50 characters";
    }
  },

  (req) => {
    const { email } = req.body;

    if (!email || typeof email !== "string") {
      return "Email is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please provide a valid email address";
    }
  },

  (req) => {
    const { password } = req.body;

    if (!password || typeof password !== "string") {
      return "Password is required";
    }

    if (password.length < 8) {
      return "Password must contain at least 8 characters";
    }
  }

]);


// ========================================
// LOGIN VALIDATION
// ========================================

const validateLogin = validateMiddleware([

  (req) => {
    const { email } = req.body;

    if (!email || typeof email !== "string") {
      return "Email is required";
    }
  },

  (req) => {
    const { password } = req.body;

    if (!password || typeof password !== "string") {
      return "Password is required";
    }
  }

]);


// ========================================
// AUTHENTICATION ROUTES
// ========================================

// Register a new user
router.post("/register", validateRegister, register);

// Login existing user
router.post("/login", validateLogin, login);

// Get currently logged-in user
router.get("/me", authMiddleware, getMe);


// ========================================
// EXPORT ROUTER
// ========================================

module.exports = router;