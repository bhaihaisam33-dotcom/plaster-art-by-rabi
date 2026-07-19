import express from "express";
import {
  getStats,
  getAllOrders,
  getAdminOrderById,
  updateOrderStatus,
  getNotifications,
  markAllNotificationsRead,
} from "../controllers/adminController.js";
import { getAnalytics } from "../controllers/analyticsController.js";
import { getUsers } from "../controllers/userController.js";
import {
  getAllCategoriesAdmin,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// every route here requires a logged-in user with role "admin"
router.use(protect, admin);

router.get("/stats", getStats);
router.get("/analytics", getAnalytics);
router.get("/orders", getAllOrders);
router.get("/orders/:id", getAdminOrderById);
router.put("/orders/:id/status", updateOrderStatus);
router.get("/users", getUsers);
router.get("/notifications", getNotifications);
router.put("/notifications/read-all", markAllNotificationsRead);

router.get("/categories", getAllCategoriesAdmin);
router.post("/categories", createCategory);
router.put("/categories/:id", updateCategory);
router.delete("/categories/:id", deleteCategory);

export default router;
