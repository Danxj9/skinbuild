import express from "express";
import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";
import { protect } from "../middleware/authMiddleware.js";
import Order from "../models/orderModel.js";

const router = express.Router();

// Get current user's cart
router.get("/", protect, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart) return res.json({ items: [] });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add or update cart items (payload: { items: [{ productId, quantity }] })
router.post("/", protect, async (req, res) => {
  try {
    const { items } = req.body; // array of { productId, quantity }
    if (!Array.isArray(items)) return res.status(400).json({ message: "Invalid items" });

    // Build cart items
    const cartItems = [];
    for (const it of items) {
      const prod = await Product.findById(it.productId);
      if (!prod) continue;
      cartItems.push({ product: prod._id, quantity: it.quantity || 1 });
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = new Cart({ user: req.user._id, items: cartItems });
    else {
      cart.items = cartItems;
      cart.updatedAt = Date.now();
    }

    await cart.save();
    const populated = await cart.populate("items.product");
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Remove an item from cart
router.delete("/item/:productId", protect, async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(it => it.product.toString() !== productId);
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Checkout: convert cart to Order (body: { address, phone, type: 'order'|'preorder', paid: boolean })
router.post("/checkout", protect, async (req, res) => {
  try {
    const { address, phone, type = "order", paid = false } = req.body;
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    if (!cart || !cart.items.length) return res.status(400).json({ message: "Cart is empty" });

    // compute total
    let total = 0;
    const orderProducts = cart.items.map(it => {
      const p = it.product;
      const qty = it.quantity;
      const price = p.price || 0;
      total += price * qty;
      return {
        product: p._id,
        name: p.name,
        price,
        quantity: qty
      };
    });

    const order = new Order({
      user: req.user._id,
      products: orderProducts,
      totalPrice: total,
      address,
      phone,
      status: "pending",
      type,
      paid
    });

    await order.save();

    // Optionally: empty user's cart after checkout
    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
