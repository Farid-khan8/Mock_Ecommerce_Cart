const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
    userId: { type: String, default: "mock-user" }, // Mock user for simplicity
    productId: { type: String, required: true },
    quantity: { type: Number, required: true },
});

module.exports = mongoose.model("Cart", cartSchema);
