const categoryService = require("./category.service");
const { createSchema, updateSchema } = require("./category.validation");

const getActive = async (req, res) => {
  res.json({ success: true, data: await categoryService.getActive() });
};

const getAll = async (req, res) => {
  res.json({ success: true, data: await categoryService.getAll() });
};

const create = async (req, res) => {
  const data = createSchema.parse(req.body);
  res
    .status(201)
    .json({ success: true, data: await categoryService.create(data) });
};

const update = async (req, res) => {
  const data = updateSchema.parse(req.body);
  res.json({
    success: true,
    data: await categoryService.update(req.params.id, data),
  });
};

const remove = async (req, res) => {
  await categoryService.remove(req.params.id);
  res.json({ success: true, message: "Category deleted" });
};

module.exports = { getActive, getAll, create, update, remove };
