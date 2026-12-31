const mongoose = require("mongoose");
const Brand = require("./brand.model");
const slugify = require("../../utils/slugify");

const fail = (status, message) => Object.assign(new Error(message), { status });

const findBrand = async (id) => {
  const brand = mongoose.isValidObjectId(id) && (await Brand.findById(id));
  if (!brand) throw fail(404, "Brand pawa jay nai");
  return brand;
};

const getAll = () => Brand.find().sort({ name: 1 });

const getActive = () => Brand.find({ isActive: true }).sort({ name: 1 });

const create = (data) => Brand.create({ ...data, slug: slugify(data.name) });

const update = async (id, data) => {
  const brand = await findBrand(id);

  brand.set(data);
  brand.slug = slugify(brand.name);
  return brand.save();
};

const remove = async (id) => {
  const brand = await findBrand(id);
  await brand.deleteOne();
};

module.exports = { getAll, getActive, create, update, remove };
