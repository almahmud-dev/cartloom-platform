const express = require("express");

const router = express.Router();

// API health check
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CartLoom API is running successfully.",
    timestamp: new Date().toISOString(),
  });
});

// Module routes will be registered here
// Example:
// router.use("/auth", authRoutes);
// router.use("/users", userRoutes);
// router.use("/products", productRoutes);
// router.use("/categories", categoryRoutes);
// router.use("/brands", brandRoutes);
// router.use("/cart", cartRoutes);
// router.use("/orders", orderRoutes);
// router.use("/inventory", inventoryRoutes);
// router.use("/customers", customerRoutes);
// router.use("/coupons", couponRoutes);
// router.use("/reviews", reviewRoutes);
// router.use("/payments", paymentRoutes);
// router.use("/dashboard", dashboardRoutes);
// router.use("/uploads", uploadRoutes);

module.exports = router;
