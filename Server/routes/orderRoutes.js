import express from "express";
import Order from "../models/orderModel.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import sendEmail from "./utils/sendEmail.js";

const router = express.Router();

/*----------------------------------------------------------------
📌 1. USER — CREATE NEW ORDER
----------------------------------------------------------------*/
router.post("/", protect, async (req, res) => {
  try {
    const { products, totalPrice, shippingAddress } = req.body;

    const order = new Order({
      user: req.user._id,
      products,
      totalPrice,
      shippingAddress,
      status: "pending",
      paid: false,
    });

    const createdOrder = await order.save();

    /*------------------------------------------------------------
    📩 Send Email to Admin About New Order
    ------------------------------------------------------------*/
    await sendEmail(
      process.env.ADMIN_EMAIL,
      "New Order Received — SkinBuild",
      `
        <h2>New Order Alert</h2>
        <p>A new order has been placed on SkinBuild.</p>

        <p><strong>Customer Name:</strong> ${req.user.name}</p>
        <p><strong>Email:</strong> ${req.user.email}</p>
        <p><strong>Total Price:</strong> ₦${createdOrder.totalPrice}</p>
        <p><strong>Order ID:</strong> ${createdOrder._id}</p>

        <p>Log in to the admin dashboard to view full invoice details.</p>
      `
    );

    /*------------------------------------------------------------
    📩 Send Email/Notification to User
    ------------------------------------------------------------*/
    await sendEmail(
      req.user.email,
      "Your SkinBuild Order Has Been Received",
      `
        <h2>Order Confirmation</h2>
        <p>Hello ${req.user.name},</p>

        <p>Your order has been successfully placed.</p>

        <p><strong>Order ID:</strong> ${createdOrder._id}</p>
        <p><strong>Total Price:</strong> ₦${createdOrder.totalPrice}</p>

        <p>We will notify you when your order is processed or shipped.</p>
      `
    );

    res.status(201).json(createdOrder);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/*----------------------------------------------------------------
📌 2. USER — GET THEIR OWN ORDERS
----------------------------------------------------------------*/
router.get("/myorders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate("products.product", "name image price category");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/*----------------------------------------------------------------
📌 3. ADMIN — SALES SUMMARY
(must come BEFORE `/:id`)
----------------------------------------------------------------*/
router.get("/summary", protect, admin, async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments({});
    const totalSales = await Order.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$totalPrice" } } },
    ]);

    res.json({
      totalOrders,
      totalSales: totalSales[0]?.total || 0,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/*----------------------------------------------------------------
📌 4. ADMIN — GET ALL ORDERS (INVOICE VIEW)
----------------------------------------------------------------*/
router.get("/", protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("user", "name email")
      .populate("products.product", "name price image category")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/*----------------------------------------------------------------
📌 5. USER OR ADMIN — GET SINGLE ORDER BY ID
----------------------------------------------------------------*/
router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("products.product", "name image price category");

    if (!order) return res.status(404).json({ message: "Order not found" });

    // Owner or admin can view
    if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/*----------------------------------------------------------------
📌 6. ADMIN — UPDATE ORDER STATUS (processing, completed, etc.)
----------------------------------------------------------------*/
router.put("/:id/status", protect, admin, async (req, res) => {
  try {
    const { status, paid } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    if (status) order.status = status;
    if (typeof paid === "boolean") order.paid = paid;

    const updated = await order.save();
    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
