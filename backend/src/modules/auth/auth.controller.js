const authService = require("./auth.service");
const { registerSchema, loginSchema } = require("./auth.validation");
const { ROLES, PANEL_ROLES } = require("../../constants/roles");
const { nodeEnv } = require("../../config/env");

const isProduction = nodeEnv === "production";

// storefront ar admin panel er cookie alada, ekta arektake overwrite korbe na
const portals = {
  store: {
    roles: [ROLES.CUSTOMER],
    cookie: "refreshToken",
    path: "/api/v1/auth",
  },
  admin: {
    roles: PANEL_ROLES,
    cookie: "adminRefreshToken",
    path: "/api/v1/auth/admin",
  },
};

const cookieOptions = (portal) => ({
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: portal.path,
});

const sendSession = (res, portal, session, status = 200) => {
  const { user, accessToken, refreshToken } = session;

  res.cookie(portal.cookie, refreshToken, {
    ...cookieOptions(portal),
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(status).json({ success: true, data: { user, accessToken } });
};

const register = async (req, res) => {
  const data = registerSchema.parse(req.body);
  const session = await authService.register(data);
  sendSession(res, portals.store, session, 201);
};

const login = (portal) => async (req, res) => {
  const data = loginSchema.parse(req.body);
  const session = await authService.login(data, portal.roles);
  sendSession(res, portal, session);
};

const refresh = (portal) => async (req, res) => {
  const token = req.cookies[portal.cookie];
  const data = await authService.refresh(token, portal.roles);
  res.json({ success: true, data });
};

const logout = (portal) => async (req, res) => {
  await authService.logout(req.cookies[portal.cookie], portal.roles);
  res.clearCookie(portal.cookie, cookieOptions(portal));
  res.json({ success: true, message: "Logged out" });
};

module.exports = { portals, register, login, refresh, logout };
