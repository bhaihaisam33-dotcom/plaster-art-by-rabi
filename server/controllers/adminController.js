import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import Notification from "../models/Notification.js";

// @route GET /api/admin/stats
export const getStats = async (req, res, next) => {
  try {
    const [totalProducts, totalOrders, totalUsers, orders] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      User.countDocuments({ role: "user" }),
      Order.find({ status: { $ne: "cancelled" } }),
    ]);

    const totalRevenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);
    const pendingOrders = await Order.countDocuments({ status: "pending" });
    const lowStockProducts = await Product.countDocuments({ stock: { $lte: 5 } });

    const recentOrders = await Order.find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "name email");

    const recentUsers = await User.find({ role: "user" })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name email createdAt");

    res.json({
      success: true,
      stats: {
        totalProducts,
        totalOrders,
        totalUsers,
        totalRevenue,
        pendingOrders,
        lowStockProducts,
      },
      recentOrders,
      recentUsers,
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/orders
export const getAllOrders = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 15 } = req.query;
    const filter = {};
    if (status && status !== "all") filter.status = status;

    const pageSize = Number(limit);
    const pageNumber = Number(page);
    const total = await Order.countDocuments(filter);

    const orders = await Order.find(filter)
      .populate("user", "name email phone")
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    res.json({ success: true, orders, total, pages: Math.ceil(total / pageSize), page: pageNumber });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/orders/:id
export const getAdminOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate("user", "name email phone");
    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/admin/orders/:id/status
export const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }
    const { status, isPaid } = req.body;
    if (status) order.status = status;
    if (status === "delivered") order.deliveredAt = new Date();
    if (typeof isPaid === "boolean") {
      order.isPaid = isPaid;
      if (isPaid) order.paidAt = new Date();
    }
    const updated = await order.save();
    res.json({ success: true, order: updated });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/notifications
export const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({}).sort({ createdAt: -1 }).limit(30);
    const unreadCount = await Notification.countDocuments({ isRead: false });
    res.json({ success: true, notifications, unreadCount });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/admin/notifications/read-all
export const markAllNotificationsRead = async (req, res, next) => {
  try {
    await Notification.updateMany({ isRead: false }, { isRead: true });
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};
