const router = require("express").Router();
const authRoutes = require("../modules/auth/auth.routes");
const userRoutes = require("../modules/users/user.routes");

router.get("/health", (req, res) => {
  res.json({ success: true, message: "CartLoom API is running" });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);

module.exports = router;