const mongoose = require("mongoose");
const Product = require("./product.model");
const Category = require("../categories/category.model");
const Brand = require("../brands/brand.model");
const categoryService = require("../categories/category.service");
const slugify = require("../../utils/slugify");
const { deleteImage } = require("../uploads/upload.service");

const fail = (status, message) => Object.assign(new Error(message), { status });

const sorts = {
  newest: { createdAt: -1 },
  price_asc: { minPrice: 1 },
  price_desc: { minPrice: -1 },
};

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const paginate = async (filter, { sort, page, limit }) => {
  const [items, total] = await Promise.all([
    Product.find(filter)
      .populate("category brand", "name slug")
      .sort(sorts[sort])
      .skip((page - 1) * limit)
      .limit(limit),
    Product.countDocuments(filter),
  ]);

  return { items, total, page, pages: Math.ceil(total / limit) };
};

const getPublic = async (query) => {
  const { search, category, brand, minPrice, maxPrice, inStock, featured } =
    query;

  let categories = await categoryService.getActive();
  if (category) {
    const selected = categories.find((c) => c.slug === category);
    categories = selected
      ? categories.filter(
          (c) => c.id === selected.id || String(c.parent) === selected.id,
        )
      : [];
  }

  const filter = {
    isActive: true,
    category: { $in: categories.map((c) => c._id) },
  };

  if (search) filter.name = new RegExp(escapeRegex(search), "i");
  if (brand) {
    const found = await Brand.findOne({ slug: brand, isActive: true });
    filter.brand = found ? found._id : { $in: [] };
  }
  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.minPrice = {};
    if (minPrice !== undefined) filter.minPrice.$gte = minPrice;
    if (maxPrice !== undefined) filter.minPrice.$lte = maxPrice;
  }
  if (inStock) filter.totalStock = { $gt: 0 };
  if (featured) filter.isFeatured = true;

  return paginate(filter, query);
};

const getAll = (query) => {
  const filter = query.search
    ? { name: new RegExp(escapeRegex(query.search), "i") }
    : {};
  return paginate(filter, query);
};

const getBySlug = async (slug) => {
  const categories = await categoryService.getActive();
  const product = await Product.findOne({
    slug,
    isActive: true,
    category: { $in: categories.map((c) => c._id) },
  }).populate("category brand", "name slug");

  if (!product) throw fail(404, "Product pawa jay nai");
  return product;
};

const getById = async (id) => {
  const product = mongoose.isValidObjectId(id) && (await Product.findById(id));
  if (!product) throw fail(404, "Product pawa jay nai");
  return product;
};

const checkRefs = async ({ category, brand }) => {
  if (category && !(await Category.exists({ _id: category }))) {
    throw fail(400, "Category pawa jay nai");
  }
  if (brand && !(await Brand.exists({ _id: brand }))) {
    throw fail(400, "Brand pawa jay nai");
  }
};

const create = async (data) => {
  await checkRefs(data);
  return Product.create({ ...data, slug: slugify(data.name) });
};

const update = async (id, data) => {
  await checkRefs(data);
  const product = await getById(id);
  const oldImages = product.images.map((i) => i.publicId);

  product.set(data);
  product.slug = slugify(product.name);
  await product.save();

  const kept = new Set(product.images.map((i) => i.publicId));
  await Promise.all(oldImages.filter((i) => !kept.has(i)).map(deleteImage));
  return product;
};

const remove = async (id) => {
  const product = await getById(id);
  await product.deleteOne();
  await Promise.all(product.images.map((i) => deleteImage(i.publicId)));
};

const getStats = async () => {
  const [products, inStock, categories] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ totalStock: { $gt: 0 } }),
    Category.countDocuments(),
  ]);

  return { products, inStock, outOfStock: products - inStock, categories };
};

module.exports = {
  getPublic,
  getAll,
  getBySlug,
  getById,
  create,
  update,
  remove,
  getStats,
};
