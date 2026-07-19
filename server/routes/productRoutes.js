import express from "express";
import {
  getProducts,
  getProductByIdOrSlug,
  getCategories,
  createProductReview,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/categories", getCategories);
router.post("/", protect, admin, createProduct);
router.post("/:id/reviews", protect, createProductReview);
router.put("/:id", protect, admin, updateProduct);
router.delete("/:id", protect, admin, deleteProduct);
router.get("/:idOrSlug", getProductByIdOrSlug);

export default router;
