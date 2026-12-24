const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user.id,
      email: req.user.email,
      name: req.user.user_metadata?.name || "",
    },
  });
};

module.exports = { getMe };
