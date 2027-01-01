const { z } = require("zod");
const { imageField } = require("../uploads/upload.validation");

const id = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");

const variant = z.object({
  _id: id.optional(),
  name: z.string().trim().min(1, "Variant name dao"),
  sku: z.string().trim().toUpperCase().min(2, "SKU dao"),
  price: z.number().min(0),
  stock: z.number().int().min(0),
});

const createSchema = z.object({
  name: z.string().trim().min(2, "Product name dao").max(150),
  description: z.string().max(5000).optional(),
  category: id,
  brand: id.nullable().optional(),
  images: z.array(imageField.unwrap().unwrap()).max(5).optional(),
  variants: z
    .array(variant)
    .min(1, "Kompokkhe ekta variant dao")
    .refine(
      (list) => new Set(list.map((v) => v.sku)).size === list.length,
      "SKU duplicate",
    ),
  discount: z.number().min(0).max(90).optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

const updateSchema = createSchema.partial();

const listSchema = z.object({
  search: z.string().max(100).optional(),
  category: z.string().optional(),
  brand: z.string().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  inStock: z.enum(["true"]).optional(),
  featured: z.enum(["true"]).optional(),
  sort: z.enum(["newest", "price_asc", "price_desc"]).default("newest"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

module.exports = { createSchema, updateSchema, listSchema };
