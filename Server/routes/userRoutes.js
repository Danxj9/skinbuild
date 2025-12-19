import express from "express";
import User from "../models/userModel.js";
import { protect } from "../middleware/authMiddleware.js"; // middleware to protect routes

const router = express.Router();

// GET /api/users/profile — get logged-in user profile
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password -verificationCode -verificationCodeExpires");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/users/profile — update logged-in user profile
router.put("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const { name, email, skinType } = req.body;

    // Update fields if provided
    if (name) user.name = name;
    if (email) user.email = email;
    if (skinType) user.skinType = skinType;

    await user.save();

    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
