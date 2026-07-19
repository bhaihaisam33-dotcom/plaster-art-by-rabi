import User from "../models/User.js";

// @route GET /api/users (protected, admin)
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select("-password");
    res.json({ success: true, users });
  } catch (error) {
    next(error);
  }
};
