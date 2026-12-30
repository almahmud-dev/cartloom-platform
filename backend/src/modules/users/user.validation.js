const { z } = require("zod");
const { registerSchema } = require("../auth/auth.validation");

const createStaffSchema = registerSchema;

const statusSchema = z.object({ isActive: z.boolean() });

module.exports = { createStaffSchema, statusSchema };
