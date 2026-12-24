// Reusable API error helper
// ========================================
// CUSTOM API ERROR CLASS
// ========================================

class ApiError extends Error {

  constructor(statusCode, message) {

    super(message);

    this.statusCode = statusCode;

    this.name = "ApiError";

    // Capture proper stack trace
    Error.captureStackTrace(this, this.constructor);
  }

}

// ========================================
// EXPORT CLASS
// ========================================

module.exports = ApiError;