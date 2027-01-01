const router = require("express").Router();
const controller = require("./product.controller");
const auth = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/authorize.middleware");
const { PERMISSIONS } = require("../../constants/permissions");

const manage = [auth, authorize(PERMISSIONS.CATALOG)];

router.get("/", controller.getPublic);
router.get("/admin/stats", manage, controller.getStats);
router.get("/admin/all", manage, controller.getAll);
router.get("/admin/:id", manage, controller.getById);
router.get("/:slug", controller.getBySlug);
router.post("/", manage, controller.create);
router.patch("/:id", manage, controller.update);
router.delete("/:id", manage, controller.remove);

module.exports = router;
