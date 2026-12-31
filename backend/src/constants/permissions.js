const { ROLES } = require("./roles");

const PERMISSIONS = {
  CATALOG: "catalog",
  INVENTORY: "inventory",
  ORDERS: "orders",
  CUSTOMERS: "customers",
  REVIEWS: "reviews",
  PAYMENTS: "payments",
  COUPONS: "coupons",
  REPORTS: "reports",
  STAFF: "staff",
  SETTINGS: "settings",
};

const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: Object.values(PERMISSIONS),
  [ROLES.STAFF]: ["catalog", "inventory", "orders", "customers", "reviews"],
  [ROLES.CUSTOMER]: [],
};

const getPermissions = (role) => ROLE_PERMISSIONS[role] || [];

module.exports = { PERMISSIONS, getPermissions };
