import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Notification from "../models/Notification.js";
import { sendEmail } from "../utils/sendEmail.js";

// @route POST /api/orders (protected)
export const createOrder = async (req, res, next) => {
  try {
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    if (!orderItems || orderItems.length === 0) {
      res.status(400);
      throw new Error("No order items provided");
    }

    // Re-validate prices & stock against DB rather than trusting the client
    let itemsPrice = 0;
    const verifiedItems = [];

    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        res.status(404);
        throw new Error(`Product not found: ${item.name}`);
      }
      if (product.stock < item.qty) {
        res.status(400);
        throw new Error(`Not enough stock for "${product.name}"`);
      }
      const price = product.discountPrice > 0 ? product.discountPrice : product.price;
      itemsPrice += price * item.qty;
      verifiedItems.push({
        product: product._id,
        name: product.name,
        image: product.images[0],
        price,
        qty: item.qty,
      });

      product.stock -= item.qty;
      await product.save();
    }

    const shippingPrice = itemsPrice > 5000 ? 0 : 250;
    const totalPrice = itemsPrice + shippingPrice;

    const order = await Order.create({
      user: req.user._id,
      orderItems: verifiedItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      totalPrice,
    });

    Notification.create({
      type: "order",
      message: `New order from ${req.user.name} — ${verifiedItems.length} item(s), total Rs. ${totalPrice}`,
      relatedId: order._id,
    }).catch(() => {});

    const itemsHtml = verifiedItems
      .map((i) => `<li>${i.name} × ${i.qty} — Rs. ${i.price * i.qty}</li>`)
      .join("");

    sendEmail({
      to: process.env.BUSINESS_EMAIL,
      subject: `New order received — Rs. ${totalPrice}`,
      html: `
        <h2>New order placed</h2>
        <p><strong>Customer:</strong> ${req.user.name} (${req.user.email})</p>
        <p><strong>Items:</strong></p>
        <ul>${itemsHtml}</ul>
        <p><strong>Shipping to:</strong> ${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.phone}</p>
        <p><strong>Payment:</strong> ${paymentMethod === "cod" ? "Cash on delivery" : "Bank transfer"}</p>
        <p><strong>Total:</strong> Rs. ${totalPrice}</p>
      `,
    }).catch((err) => console.error("[email] order email to admin failed:", err.message));

    sendEmail({
      to: req.user.email,
      subject: "We've received your order — Plaster Art by Rabi",
      html: `
        <h2>Thank you for your order, ${req.user.name}!</h2>
        <p>We've received order <strong>#${order._id.toString().slice(-8).toUpperCase()}</strong> and we're getting it ready.</p>
        <ul>${itemsHtml}</ul>
        <p><strong>Total:</strong> Rs. ${totalPrice}</p>
        <p>Questions? Reply to this email or WhatsApp us at 0326 7498636.</p>
      `,
    }).catch((err) => console.error("[email] order confirmation to customer failed:", err.message));

    res.status(201).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/orders/my (protected)
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/orders/:id (protected)
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }
    if (
      order.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      res.status(403);
      throw new Error("Not authorized to view this order");
    }

    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/orders/:id/cancel (protected)
export const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }
    if (order.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not authorized");
    }
    if (["shipped", "delivered"].includes(order.status)) {
      res.status(400);
      throw new Error("Order can no longer be cancelled");
    }
    order.status = "cancelled";
    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    next(error);
  }
};
