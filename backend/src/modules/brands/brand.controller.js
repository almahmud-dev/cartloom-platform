const brandService = require("./brand.service");
const { createSchema, updateSchema } = require("./brand.validation");

const getActive = async (req, res) => {
  res.json({ success: true, data: await brandService.getActive() });
};

const getAll = async (req, res) => {
  res.json({ success: true, data: await brandService.getAll() });
};

const create = async (req, res) => {
  const data = createSchema.parse(req.body);
  res
    .status(201)
    .json({ success: true, data: await brandService.create(data) });
};

const update = async (req, res) => {
  const data = updateSchema.parse(req.body);
  res.json({
    success: true,
    data: await brandService.update(req.params.id, data),
  });
};

const remove = async (req, res) => {
  await brandService.remove(req.params.id);
  res.json({ success: true, message: "Brand deleted" });
};

module.exports = { getActive, getAll, create, update, remove };
