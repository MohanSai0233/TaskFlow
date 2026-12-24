// Validation middleware
// ========================================
// VALIDATION MIDDLEWARE
// ========================================

const validateMiddleware = (validators = []) => {

  return (req, res, next) => {
    try {

      const errors = [];

      // Execute all provided validation functions
      validators.forEach((validator) => {

        const error = validator(req);

        if (error) {
          errors.push(error);
        }

      });

      // If validation errors exist
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors
        });
      }

      // All validations passed
      next();

    } catch (error) {
      next(error);
    }
  };
};

module.exports = validateMiddleware;