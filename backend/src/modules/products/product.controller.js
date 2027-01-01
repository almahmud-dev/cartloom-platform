const service = require("./product.service");
const {
  createSchema,
  updateSchema,
  listSchema,
} = require("./product.validation");

const send = (res, data, status = 200) =>
  res.status(status).json({ success: true, data });

const getPublic = async (req, res) =>
  send(res, await service.getPublic(listSchema.parse(req.query)));
const getAll = async (req, res) =>
  send(res, await service.getAll(listSchema.parse(req.query)));
const getBySlug = async (req, res) =>
  send(res, await service.getBySlug(req.params.slug));
const getById = async (req, res) =>
  send(res, await service.getById(req.params.id));
const getStats = async (req, res) => send(res, await service.getStats());
const create = async (req, res) =>
  send(res, await service.create(createSchema.parse(req.body)), 201);
const update = async (req, res) =>
  send(res, await service.update(req.params.id, updateSchema.parse(req.body)));

const remove = async (req, res) => {
  await service.remove(req.params.id);
  send(res, null);
};

module.exports = {
  getPublic,
  getAll,
  getBySlug,
  getById,
  getStats,
  create,
  update,
  remove,
};
