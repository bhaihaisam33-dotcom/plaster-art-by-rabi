import mongoose from "mongoose";
import slugify from "slugify";

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    description: { type: String, required: true },
    shortDescription: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, default: 0 },
    images: [{ type: String, required: true }],
    category: {
      type: String,
      required: true,
      enum: ["wall-art", "sculptures", "decor-pieces", "custom-orders", "miniatures"],
    },
    material: { type: String, default: "Premium Plaster of Paris" },
    dimensions: { type: String, default: "" },
    weight: { type: String, default: "" },
    stock: { type: Number, required: true, default: 0, min: 0 },
    featured: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    reviews: [reviewSchema],
    tags: [{ type: String }],
  },
  { timestamps: true }
);

// IMPORTANT: pre("validate") runs for BOTH .save() and insertMany(), unlike
// pre("save") which insertMany() silently skips. This is what generates the
// slug used by /product/:slug — without it every seeded product would have
// no slug and product pages would 404 ("Product not found").
productSchema.pre("validate", function (next) {
  if (this.isModified("name") || !this.slug) {
    this.slug = slugify(`${this.name}-${Math.random().toString(36).slice(2, 7)}`, {
      lower: true,
      strict: true,
    });
  }
  next();
});

productSchema.index({ name: "text", description: "text", tags: "text" });

export default mongoose.model("Product", productSchema);
