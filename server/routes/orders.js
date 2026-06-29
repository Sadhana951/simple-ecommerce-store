import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

// ===========================
// Place Order
// ===========================
router.post("/", async (req, res) => {
  try {
    const { userId, products, totalPrice } = req.body;

    const order = new Order({
      userId,
      products,
      totalPrice,
    });

    await order.save();

    res.status(201).json({
      message: "Order placed successfully!",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===========================
// Get All Orders
// ===========================
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "username email")
      .populate("products.productId", "name price");

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
