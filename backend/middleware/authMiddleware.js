const { authClient, createUserClient } = require("../config/supabase");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    const token = authHeader.slice("Bearer ".length).trim();
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access token missing.",
      });
    }

    if (!authClient) {
      return res.status(503).json({
        success: false,
        message: "Supabase is not configured.",
      });
    }

    const { data, error } = await authClient.auth.getUser(token);
    if (error || !data.user) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired session.",
      });
    }

    req.user = data.user;
    req.supabase = createUserClient(token);
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authMiddleware;
