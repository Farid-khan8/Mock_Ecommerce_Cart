const express = require("express");
const router = express.Router();
const Product = require("../models/Product.js");

// Mock products (defining some sample products)
const mockProducts = [
    {
        id: "p1",
        name: "Wireless Headphones",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
        description: "Premium sound quality with noise cancellation",
    },
    {
        id: "p2",
        name: "Smart Watch",
        price: 249.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
        description: "Track your fitness and stay connected",
    },
    {
        id: "p3",
        name: "Laptop Backpack",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
        description: "Durable and spacious with USB charging port",
    },
    {
        id: "p4",
        name: "Mouse",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300",
        description: "Ergonomic design for comfort",
    },
    {
        id: "p5",
        name: "Keyboard",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300",
        description: "Mechanical keys for a better typing experience",
    },
    {
        id: "p6",
        name: "Portable Charger",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300",
        description: "20000mAh fast charging power bank",
    },
    {
        id: "p7",
        name: "USB-C Hub",
        price: 44.99,
        image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300",
        description: "7-in-1 multiport adapter",
    },
    {
        id: "p8",
        name: "Phone Stand",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300",
        description: "Adjustable aluminum phone holder",
    },
];

//Initialize mock products at first run
async function initProducts() {
    try {
        const count = await Product.countDocuments();
        if (count === 0) {
            await Product.insertMany(mockProducts);
            console.log("Mock products initialized");
        }
    } catch (err) {
        console.error("Error initializing products:", err);
    }
}
initProducts();

// GET /api/products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/products (add a new product)
router.post("/", async (req, res) => {
    const { name, price, image, description } = req.body;
    if (!name || !price || isNaN(price)) {
        return res
            .status(400)
            .json({ error: "Name and valid price are required" });
    }
    try {
        const newProduct = new Product({
            id: `p${Date.now()}`, // Auto-generate unique ID
            name,
            price: parseFloat(price),
            image: image || "",
            description: description || "",
        });
        await newProduct.save();
        res.status(201).json(newProduct); // Return the new product
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
