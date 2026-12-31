const { getPermissions } = require("../constants/permissions");

const authorize = (permission) => (req, res, next) => {
  if (!getPermissions(req.user.role).includes(permission)) {
    return res.status(403).json({ success: false, message: "Permission nai" });
  }
  next();
};

module.exports = authorize;
