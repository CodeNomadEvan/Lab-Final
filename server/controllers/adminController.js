const User = require("../models/User");
exports.pendingUsers = async (req, res, next) => {
  try {
    const users = await User.find({ status: "Pending" }).select("-password").sort({ createdAt: 1 });
    res.json({ success: true, count: users.length, data: users });
  } catch (error) { next(error); }
};
exports.setUserStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["Approved", "Rejected"].includes(status)) return res.status(400).json({ success: false, message: "Status must be Approved or Rejected" });
    const user = await User.findByIdAndUpdate(req.params.id, { status }, { new: true }).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, message: `User ${status.toLowerCase()}`, data: user });
  } catch (error) { next(error); }
};
