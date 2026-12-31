const { z } = require("zod");
const { imageField } = require("../uploads/upload.validation");

const createSchema = z.object({
  name: z.string().trim().min(2, "Brand name dao").max(60),
  image: imageField,
  isActive: z.boolean().optional(),
});

const updateSchema = createSchema.partial();

module.exports = { createSchema, updateSchema };
