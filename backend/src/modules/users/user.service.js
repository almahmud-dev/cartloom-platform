const mongoose = require("mongoose");
const User = require("./user.model");
const { ROLES } = require("../../constants/roles");

const fail = (status, message) => Object.assign(new Error(message), { status });

const getUsers = (role) => {
  const filter = Object.values(ROLES).includes(role) ? { role } : {};
  return User.find(filter).sort({ createdAt: -1 });
};

const createStaff = async (data) => {
  const exists = await User.exists({ email: data.email });
  if (exists) throw fail(409, "Ei email diye account ache");

  return User.create({ ...data, role: ROLES.STAFF });
};

const setStatus = async (id, isActive) => {
  if (!mongoose.isValidObjectId(id)) throw fail(400, "Invalid user id");

  const user = await User.findById(id);
  if (!user) throw fail(404, "User pawa jay nai");
  if (user.role === ROLES.ADMIN)
    throw fail(403, "Admin ke bondho kora jabe na");

  user.isActive = isActive;
  return user.save();
};

module.exports = { getUsers, createStaff, setStatus };
