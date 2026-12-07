const router = require("express").Router();
const { pendingUsers, setUserStatus } = require("../controllers/adminController");
const { protect, allowRoles } = require("../middlewares/authMiddleware");
router.use(protect, allowRoles("admin"));
router.get("/users/pending", pendingUsers);
router.patch("/users/:id/approve", (req, res, next) => { req.body.status = "Approved"; next(); }, setUserStatus);
router.patch("/users/:id/reject", (req, res, next) => { req.body.status = "Rejected"; next(); }, setUserStatus);
module.exports = router;
