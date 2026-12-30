const router = require("express").Router();
const controller = require("./auth.controller");
const { authLimiter } = require("../../middleware/rate-limit.middleware");

const { store, admin } = controller.portals;

router.post("/register", authLimiter, controller.register);
router.post("/login", authLimiter, controller.login(store));
router.post("/refresh", controller.refresh(store));
router.post("/logout", controller.logout(store));

router.post("/admin/login", authLimiter, controller.login(admin));
router.post("/admin/refresh", controller.refresh(admin));
router.post("/admin/logout", controller.logout(admin));

module.exports = router;
