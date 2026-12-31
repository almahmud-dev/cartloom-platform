const { z } = require("zod");

const createSchema = z.object({
  name: z.string().trim().min(2, "Brand name dao").max(60),
  isActive: z.boolean().optional(),
});

const updateSchema = createSchema.partial();

module.exports = { createSchema, updateSchema };
