const { z } = require("zod");

const email = z.string().trim().toLowerCase().pipe(z.email("Valid email dao"));
const password = z.string().min(8, "Password kompokkhe 8 character").max(72);

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name dao").max(60),
  email,
  password,
});

const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password dao"),
});

module.exports = { registerSchema, loginSchema, email, password };
