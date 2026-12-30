const router = require("express").Router();
const controller = require("./user.controller");
const auth = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/authorize.middleware");
const { ROLES } = require("../../constants/roles");

router.get("/me", auth, controller.getMe);

router.get("/", auth, authorize(ROLES.ADMIN), controller.getUsers);
router.post("/staff", auth, authorize(ROLES.ADMIN), controller.createStaff);
router.patch("/:id/status", auth, authorize(ROLES.ADMIN), controller.setStatus);

module.exports = router;
