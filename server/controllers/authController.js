const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ success: false, message: "Name, email and password (minimum 8 characters) are required" });
    }
    const normalizedEmail = email.toLowerCase().trim();
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: normalizedEmail, password: hashedPassword, role: "pharmacist", status: "Pending" });
    res.status(201).json({ success: true, message: "Registration submitted. Wait for admin approval.", data: { id: user._id, status: user.status } });
  } catch (error) { next(error); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || "").toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    if (user.status !== "Approved") {
      return res.status(403).json({ success: false, message: `Account status: ${user.status}. Login is not allowed.` });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "30m" });
    res.json({ success: true, message: "Login successful", data: { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } } });
  } catch (error) { next(error); }
};

exports.me = async (req, res) => res.json({ success: true, data: req.user });
