import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
connectDB(); // Connect to MongoDB

const app = express();
app.use(express.json());
app.use(cors());

// Auth routes must come AFTER app is created
app.use("/api/auth", authRoutes);
app.use("/api/users", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes); 
app.use("/api/products", authRoutes);
app.use("/api/admin", adminRoutes);


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, "..");

// Static files
app.use(express.static(rootDir));
app.use("/pages", express.static(path.join(rootDir, "pages")));
app.use("/css", express.static(path.join(rootDir, "css")));
app.use("/js", express.static(path.join(rootDir, "js")));
app.use("/image", express.static(path.join(rootDir, "image")));
app.use("/public", express.static(path.join(rootDir, "public")));

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

// Frontend pages
app.get("/", (req, res) => res.send("SkinBuild API is running..."));

app.get("/login", (req, res) => {
  res.sendFile(path.join(rootDir, "pages/login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(rootDir, "pages/register.html"));
});

app.get("/products", (req, res) => {
  res.sendFile(path.join(rootDir, "pages/product_categories.html"));
});

app.get("/verify", (req, res) => {
  res.sendFile(path.join(rootDir, "pages/verify.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
