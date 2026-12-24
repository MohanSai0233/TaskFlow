// Reusable helper function
const jwt = require("jsonwebtoken");

// ========================================
// GENERATE JWT TOKEN
// ========================================

const generateToken = (userId) => {

  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  const token = jwt.sign(
    {
      id: userId.toString()
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );

  return token;
};

// ========================================
// EXPORT FUNCTION
// ========================================

module.exports = generateToken;