const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart.js");
const Product = require("../models/Product.js");

// POST /api/cart (add item)
router.post("/", async (req, res) => {
    // console.log("Received request body:", req.body); // Log incoming data
    const { productId, qty } = req.body;
    try {
        // console.log("Checking for existing cart item...");
        const existing = await Cart.findOne({ userId: "mock-user", productId });
        if (existing) {
            // console.log("Updating existing item:", existing);
            existing.quantity += qty;
            await existing.save();
        } else {
            // console.log("Creating new cart item");
            const newItem = new Cart({ productId, quantity: qty });
            await newItem.save();
        }
        // console.log("Item added successfully");
        res.json({ message: "Item added" });
    } catch (err) {
        // console.error("Error in POST /api/cart:", err); // Log the full error
        res.status(500).json({ error: err.message });
    }
});

// DELETE /api/cart/:id (remove item by productId)
router.delete("/:id", async (req, res) => {
    try {
        await Cart.deleteOne({ userId: "mock-user", productId: req.params.id });
        res.json({ message: "Item removed" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/cart (get cart + total)
router.get("/", async (req, res) => {
    try {
        const cartItems = await Cart.find({ userId: "mock-user" });
        const products = await Product.find();
        let total = 0;
        const enrichedCart = cartItems.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            const subtotal = product.price * item.quantity;
            total += subtotal;
            return {
                ...item.toObject(),
                name: product.name,
                price: product.price,
                subtotal,
            };
        });
        res.json({ items: enrichedCart, total });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/cart/checkout (mock checkout)
router.post("/checkout", async (req, res) => {
    const { cartItems } = req.body;
    try {
        // Calculate total from cartItems
        let total = 0;
        cartItems.forEach((item) => (total += item.subtotal));
        // Clear cart (mock)
        await Cart.deleteMany({ userId: "mock-user" });
        res.json({
            receipt: {
                total,
                timestamp: new Date(),
                message: "Checkout successful!",
            },
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
