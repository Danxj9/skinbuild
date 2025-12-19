import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";

const router = express.Router();

// Helper function to generate 6-digit code
const generateVerificationCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// REGISTER route
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate verification code and expiry (1 hour)
    const verificationCode = generateVerificationCode();
    const verificationCodeExpires = Date.now() + 3600 * 1000; // 1 hour in ms

    // Create new user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      verificationCode,
      verificationCodeExpires,
      isVerified: false,
    });

    await user.save();

    // Send verification email
    await sendEmail(
      email,
      "Verify your SkinBuild account",
      `Your verification code is: ${verificationCode}`
    );

    res.status(201).json({ message: "User registered! Check your email for the verification code." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// VERIFY email route
router.post("/verify", async (req, res) => {
  try {
    const { email, code } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.isVerified) return res.status(400).json({ message: "User already verified" });

    if (user.verificationCode !== code)
      return res.status(400).json({ message: "Invalid verification code" });

    if (user.verificationCodeExpires < Date.now())
      return res.status(400).json({ message: "Verification code expired" });

    // Mark user as verified
    user.isVerified = true;
    user.verificationCode = null;
    user.verificationCodeExpires = null;

    await user.save();

    res.json({ message: "✅ Email verified successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// LOGIN route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    if (!user.isVerified) return res.status(401).json({ message: "Please verify your email first" });

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" });

    // Optionally send login notification email
    await sendEmail(email, "New Login Detected", `A new login was detected on your account.`);

    res.json({
      message: "✅ Login successful",
      token,
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
