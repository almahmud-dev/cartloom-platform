const mongoose = require("mongoose");
const imageSchema = require("../../utils/imageSchema");

const variantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  sku: { type: String, required: true, trim: true, uppercase: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0 },
});

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      default: null,
    },
    images: [imageSchema],
    variants: [variantSchema],
    discount: { type: Number, default: 0, min: 0, max: 90 },
    minPrice: Number,
    totalStock: Number,
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

productSchema.index({ "variants.sku": 1 }, { unique: true });

// sort ar filter er jonno discount er porer dam ar mot stock rakha
productSchema.pre("save", function () {
  const lowest = Math.min(...this.variants.map((v) => v.price));
  this.minPrice = Math.round(lowest * (1 - this.discount / 100));
  this.totalStock = this.variants.reduce((sum, v) => sum + v.stock, 0);
});

module.exports = mongoose.model("Product", productSchema);
