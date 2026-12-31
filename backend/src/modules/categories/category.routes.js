const router = require("express").Router();
const controller = require("./category.controller");
const auth = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/authorize.middleware");
const { PERMISSIONS } = require("../../constants/permissions");

const manageCatalog = [auth, authorize(PERMISSIONS.CATALOG)];

router.get("/", controller.getActive);
router.get("/all", manageCatalog, controller.getAll);
router.post("/", manageCatalog, controller.create);
router.patch("/:id", manageCatalog, controller.update);
router.delete("/:id", manageCatalog, controller.remove);

module.exports = router;
