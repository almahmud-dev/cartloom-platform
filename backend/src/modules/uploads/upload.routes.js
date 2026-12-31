const router = require("express").Router();
const controller = require("./upload.controller");
const auth = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/authorize.middleware");
const uploadFile = require("../../middleware/upload.middleware");
const { PERMISSIONS } = require("../../constants/permissions");

router.post(
  "/",
  auth,
  authorize(PERMISSIONS.CATALOG),
  uploadFile,
  controller.upload,
);

module.exports = router;
