// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/potteryApp", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.error("❌ MongoDB Error:", err));

// Order Schema
const orderSchema = new mongoose.Schema({
  product: { name: String, price: Number },
  quantity: Number,
  total: Number,
  address: String,
  payment: String,
  date: { type: Date, default: Date.now },
});

// Model
const Order = mongoose.model("Order", orderSchema);

// Routes
app.get("/", (req, res) => {
  res.send("🚀 Backend Running for Pottery App");
});

// Save Order
app.post("/api/orders", async (req, res) => {
  try {
    const { product, quantity, total, address, payment } = req.body;

    if (!product || !quantity || !total || !address || !payment) {
      return res.status(400).json({ message: "⚠️ All fields are required" });
    }

    const newOrder = new Order({ product, quantity, total, address, payment });
    await newOrder.save();

    res.status(201).json({ message: "✅ Order placed successfully", order: newOrder });
  } catch (error) {
    console.error("❌ Error saving order:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

// Fetch Orders (optional, for admin or history)
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ date: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
