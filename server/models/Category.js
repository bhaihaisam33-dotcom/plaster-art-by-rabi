import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    // "key" matches the values used in Product.category (wall-art, sculptures,
    // decor-pieces, custom-orders, miniatures) so the homepage tile links
    // straight into /shop?category=<key> with working filters.
    key: {
      type: String,
      required: true,
      unique: true,
      enum: ["wall-art", "sculptures", "decor-pieces", "custom-orders", "miniatures"],
    },
    label: { type: String, required: true },
    description: { type: String, default: "" },
    image: { type: String, required: true },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);
