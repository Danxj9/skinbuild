import mongoose from "mongoose";

const orderProductSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  name: String,
  price: Number,
  quantity: { type: Number, required: true, default: 1 },
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  products: [orderProductSchema],
  totalPrice: { type: Number, required: true },
  address: { type: String }, // optional shipping address
  phone: { type: String },
  status: { type: String, enum: ["pending","processing","completed","cancelled"], default: "pending" },
  type: { type: String, enum: ["order","preorder"], default: "order" },
  paid: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
export default Order;
