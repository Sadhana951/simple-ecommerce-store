import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// ===============================
// Insert Sample Products (Only Once)
// ===============================
router.get("/seed", async (req, res) => {
  try {
    const count = await Product.countDocuments();

    if (count > 0) {
      return res.json({
        message: "Products already exist.",
      });
    }

    const products = [
      {
        name: "Wireless Headphones",
        price: 1999,
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "High quality wireless headphones.",
      },
      {
        name: "Smart Watch",
        price: 2999,
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Stylish smart watch with fitness tracking.",
      },
      {
        name: "Running Shoes",
        price: 2499,
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Comfortable running shoes.",
      },
      {
        name: "Backpack",
        price: 1499,
        image:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        description: "Durable travel backpack.",
      },
    ];

    await Product.insertMany(products);

    res.json({
      message: "Sample products added successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===============================
// Get All Products
// ===============================
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ===============================
// Get Product By ID
// ===============================
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
