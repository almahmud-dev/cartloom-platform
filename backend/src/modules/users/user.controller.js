const userService = require("./user.service");
const { createStaffSchema, statusSchema } = require("./user.validation");

const getMe = (req, res) => {
  res.json({ success: true, data: req.user });
};

const getUsers = async (req, res) => {
  const users = await userService.getUsers(req.query.role);
  res.json({ success: true, data: users });
};

const createStaff = async (req, res) => {
  const data = createStaffSchema.parse(req.body);
  const user = await userService.createStaff(data);
  res.status(201).json({ success: true, data: user });
};

const setStatus = async (req, res) => {
  const { isActive } = statusSchema.parse(req.body);
  const user = await userService.setStatus(req.params.id, isActive);
  res.json({ success: true, data: user });
};

module.exports = { getMe, getUsers, createStaff, setStatus };
