const mongoose = require("mongoose");
const Category = require("./category.model");

const fail = (status, message) => Object.assign(new Error(message), { status });

const makeSlug = (name, parent) => {
  const slug = name
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

  return parent ? `${parent.slug}-${slug}` : slug;
};

const findCategory = async (id) => {
  const category =
    mongoose.isValidObjectId(id) && (await Category.findById(id));
  if (!category) throw fail(404, "Category pawa jay nai");
  return category;
};

const findParent = async (id) => {
  if (!id) return null;

  const parent = await findCategory(id);
  if (parent.parent)
    throw fail(400, "Subcategory er vitore subcategory hobe na");

  return parent;
};

const getAll = () => Category.find().sort({ name: 1 });

const getActive = async () => {
  const categories = await Category.find({ isActive: true }).sort({ name: 1 });
  const activeIds = new Set(categories.map((c) => c.id));

  // parent bondho thakle tar subcategory o dekhabo na
  return categories.filter((c) => !c.parent || activeIds.has(String(c.parent)));
};

const create = async (data) => {
  const parent = await findParent(data.parent);
  return Category.create({ ...data, slug: makeSlug(data.name, parent) });
};

const update = async (id, data) => {
  const category = await findCategory(id);
  const parentId = data.parent === undefined ? category.parent : data.parent;

  if (parentId) {
    if (String(parentId) === category.id) {
      throw fail(400, "Nijeke parent kora jabe na");
    }
    if (await Category.exists({ parent: category._id })) {
      throw fail(400, "Er subcategory ache, tai subcategory kora jabe na");
    }
  }

  const parent = await findParent(parentId);

  category.set(data);
  category.slug = makeSlug(category.name, parent);
  return category.save();
};

const remove = async (id) => {
  const category = await findCategory(id);

  if (await Category.exists({ parent: category._id })) {
    throw fail(400, "Age subcategory gula delete koro");
  }

  await category.deleteOne();
};

module.exports = { getAll, getActive, create, update, remove };
