const { z } = require("zod");

const imageField = z
  .object({
    url: z.string().startsWith("https://res.cloudinary.com/"),
    publicId: z.string().startsWith("cartloom/"),
  })
  .nullable()
  .optional();

module.exports = { imageField };
