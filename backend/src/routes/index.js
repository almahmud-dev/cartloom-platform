const router = require("express").Router();
const authRoutes = require("../modules/auth/auth.routes");
const userRoutes = require("../modules/users/user.routes");
const categoryRoutes = require("../modules/categories/category.routes");
const brandRoutes = require("../modules/brands/brand.routes");
const uploadRoutes = require("../modules/uploads/upload.routes");
const productRoutes = require("../modules/products/product.routes");

router.get("/health", (req, res) => {
  res.json({ success: true, message: "CartLoom API is running" });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/categories", categoryRoutes);
router.use("/brands", brandRoutes);
router.use("/uploads", uploadRoutes);
router.use("/products", productRoutes);

module.exports = router;
