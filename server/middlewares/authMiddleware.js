const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function protect(req, res, next) {
  try {
    if (process.env.ALLOW_STUB_AUTH === "true" && req.headers["x-current-user-id"]) {
      const stubUser = await User.findById(req.headers["x-current-user-id"]).select("-password");
      if (!stubUser) return res.status(401).json({ success: false, message: "Stub user not found" });
      req.user = stubUser;
      return next();
    }
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ success: false, message: "Authentication required" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ success: false, message: "User not found" });
    if (user.status !== "Approved") return res.status(403).json({ success: false, message: "Account is not approved" });
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}
function allowRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: "Forbidden: insufficient role" });
    }
    next();
  };
}
module.exports = { protect, allowRoles };
