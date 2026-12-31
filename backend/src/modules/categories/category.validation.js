const { z } = require("zod");

const createSchema = z.object({
  name: z.string().trim().min(2, "Category name dao").max(60),
  parent: z
    .string()
    .regex(/^[a-f\d]{24}$/i, "Invalid parent")
    .nullable()
    .optional(),
  isActive: z.boolean().optional(),
});

const updateSchema = createSchema.partial();

module.exports = { createSchema, updateSchema };
