const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: String,
    price: Number,
    description: String,
    image: String,
});

module.exports = mongoose.model("Product", productSchema);
