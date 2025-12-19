import express from "express";
import Product from "../models/productModel.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create product (Admin only)
router.post("/", protect, admin, async (req, res) => {
  try {
    const { name, description, price, image, category, isFeatured } = req.body;

    // If admin marks isFeatured true, enforce max 3
    if (isFeatured) {
      const count = await Product.countDocuments({ isFeatured: true });
      if (count >= 3) {
        return res.status(400).json({ message: "Maximum 3 featured products allowed. Unfeature another first." });
      }
    }

    const product = new Product({ name, description, price, image, category, isFeatured: !!isFeatured });
    const created = await product.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get products by category
router.get("/category/:categoryName", async (req, res) => {
  try {
    const { categoryName } = req.params;
    const products = await Product.find({ category: categoryName });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get featured products (limit 3)
router.get("/featured", async (req, res) => {
  try {
    const featuredProducts = await Product.find({ isFeatured: true }).limit(3);
    res.json(featuredProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Set featured products (Admin only)
router.put("/featured", protect, admin, async (req, res) => {
  try {
    const { productIds } = req.body;
    if (!productIds || productIds.length !== 3) {
      return res.status(400).json({ message: "Exactly 3 product IDs required." });
    }
    await Product.updateMany({}, { isFeatured: false });
    await Product.updateMany({ _id: { $in: productIds } }, { isFeatured: true });
    res.json({ message: "Featured products updated." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) res.json(product);
    else res.status(404).json({ message: "Product not found" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update product (Admin only)
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const { name, description, price, image, category, isFeatured } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // If setting isFeatured true on update, check cap
    if (isFeatured && !product.isFeatured) {
      const count = await Product.countDocuments({ isFeatured: true });
      if (count >= 3) {
        return res.status(400).json({ message: "Maximum 3 featured products allowed. Unfeature another first." });
      }
    }

    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.image = image || product.image;
    product.category = category || product.category;
    if (typeof isFeatured === "boolean") product.isFeatured = isFeatured;

    const updated = await product.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete product (Admin only)
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    await product.remove();
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
