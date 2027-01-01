const mongoose = require("mongoose");
const Brand = require("./brand.model");
const Product = require("../products/product.model");
const slugify = require("../../utils/slugify");
const { deleteImage } = require("../uploads/upload.service");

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
  const oldImage = brand.image?.publicId;

  brand.set(data);
  brand.slug = slugify(brand.name);
  await brand.save();

  if (oldImage !== brand.image?.publicId) await deleteImage(oldImage);
  return brand;
};

const remove = async (id) => {
  const brand = await findBrand(id);
  if (await Product.exists({ brand: brand._id })) {
  throw fail(400, "Ei brand er product ache");
}
  await brand.deleteOne();
  await deleteImage(brand.image?.publicId);
};

module.exports = { getAll, getActive, create, update, remove };
