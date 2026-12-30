const jwt = require("jsonwebtoken");
const User = require("../users/user.model");
const { ROLES } = require("../../constants/roles");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../../utils/generateToken");

const fail = (status, message) => Object.assign(new Error(message), { status });

const createSession = (user) => ({
  user,
  accessToken: generateAccessToken(user),
  refreshToken: generateRefreshToken(user),
});

const register = async (data) => {
  const exists = await User.exists({ email: data.email });
  if (exists) throw fail(409, "Ei email diye account ache");

  const user = await User.create({ ...data, role: ROLES.CUSTOMER });
  return createSession(user);
};

const login = async ({ email, password }, allowedRoles) => {
  const user = await User.findOne({ email }).select("+password");

  const valid =
    user &&
    allowedRoles.includes(user.role) &&
    (await user.comparePassword(password));

  if (!valid) throw fail(401, "Email ba password vul");
  if (!user.isActive) throw fail(403, "Account bondho ache");

  return createSession(user);
};

const getUserFromRefreshToken = async (token, allowedRoles) => {
  if (!token) throw fail(401, "Login koro");

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  } catch {
    throw fail(401, "Session sesh, abar login koro");
  }

  const user = await User.findById(payload.id);

  if (
    !user ||
    !user.isActive ||
    user.tokenVersion !== payload.v ||
    !allowedRoles.includes(user.role)
  ) {
    throw fail(401, "Session sesh, abar login koro");
  }

  return user;
};

const refresh = async (token, allowedRoles) => {
  const user = await getUserFromRefreshToken(token, allowedRoles);
  return { user, accessToken: generateAccessToken(user) };
};

const logout = async (token, allowedRoles) => {
  try {
    const user = await getUserFromRefreshToken(token, allowedRoles);
    await User.updateOne({ _id: user._id }, { $inc: { tokenVersion: 1 } });
  } catch (error) {
    // token age theke invalid hole kichu korar nai
    if (error.status !== 401) throw error;
  }
};

module.exports = { register, login, refresh, logout };
