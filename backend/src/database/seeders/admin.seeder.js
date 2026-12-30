require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoose = require("mongoose");
const connectDB = require("../../config/database");
const User = require("../../modules/users/user.model");
const { ROLES } = require("../../constants/roles");

const seedAdmin = async () => {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
    throw new Error("ADMIN_EMAIL ar 8+ character er ADMIN_PASSWORD dao");
  }

  await connectDB();

  const exists = await User.exists({ email: ADMIN_EMAIL.toLowerCase() });

  if (exists) {
    console.log("Ei email diye user age theke ache");
    return;
  }

  await User.create({
    name: ADMIN_NAME || "Admin",
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: ROLES.ADMIN,
  });

  console.log("Admin created");
};

seedAdmin()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
