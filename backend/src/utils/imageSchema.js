const mongoose = require("mongoose");

module.exports = new mongoose.Schema(
  { url: String, publicId: String },
  { _id: false },
);
