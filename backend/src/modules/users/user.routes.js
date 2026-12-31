const router = require("express").Router();
const controller = require("./user.controller");
const auth = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/authorize.middleware");
const { PERMISSIONS } = require("../../constants/permissions");

const manageStaff = [auth, authorize(PERMISSIONS.STAFF)];

router.get("/me", auth, controller.getMe);
router.get("/", manageStaff, controller.getUsers);
router.post("/staff", manageStaff, controller.createStaff);
router.patch("/:id/status", manageStaff, controller.setStatus);

module.exports = router;
