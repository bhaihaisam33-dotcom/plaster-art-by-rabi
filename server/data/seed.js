import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import Category from "../models/Category.js";
import products from "./products.js";

dotenv.config();

// These are just starter placeholders so the homepage "Browse by form"
// section isn't empty on a fresh install — the admin can replace every one
// of these from Admin Panel → Categories by uploading a real photo from
// their device, no code changes needed.
const defaultCategories = [
  {
    key: "wall-art",
    label: "Wall Art",
    description: "Reliefs & panels",
    image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=700&q=80",
    displayOrder: 1,
  },
  {
    key: "sculptures",
    label: "Sculptures",
    description: "Forms & busts",
    image: "https://images.unsplash.com/photo-1554188248-986adbb73be4?w=700&q=80",
    displayOrder: 2,
  },
  {
    key: "decor-pieces",
    label: "Decor Pieces",
    description: "Trays & lighting",
    image: "https://images.unsplash.com/photo-1602872030490-4a484a7b3ba6?w=700&q=80",
    displayOrder: 3,
  },
  {
    key: "custom-orders",
    label: "Custom Orders",
    description: "Made for you",
    image: "https://images.unsplash.com/photo-1605369429669-440f7df02fc1?w=700&q=80",
    displayOrder: 4,
  },
];

const seed = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    await Product.create(products);

    const categoryCount = await Category.countDocuments();
    if (categoryCount === 0) {
      await Category.create(defaultCategories);
    }

    const adminExists = await User.findOne({ email: "admin@plasterartbyrabi.com" });
    if (!adminExists) {
      await User.create({
        name: "Rabi (Admin)",
        email: "admin@plasterartbyrabi.com",
        password: "admin12345",
        phone: "03267498636",
        role: "admin",
      });
    }

    console.log("Sample products, default category tiles & admin user seeded successfully.");
    process.exit();
  } catch (error) {
    console.error(`Seeding error: ${error.message}`);
    process.exit(1);
  }
};

const destroy = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    console.log("All products destroyed.");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroy();
} else {
  seed();
}
