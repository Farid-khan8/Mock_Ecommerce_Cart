import React, { useState, useEffect } from "react";
import axios from "axios";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import "./App.css";

function App() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState({ items: [], total: 0 });
    const [showCheckout, setShowCheckout] = useState(false);
    const [receipt, setReceipt] = useState(null);

    useEffect(() => {
        fetchProducts();
        fetchCart();
    }, []);

    const fetchProducts = async () => {
        const res = await axios.get("http://localhost:5001/api/products");
        setProducts(res.data);
    };

    const fetchCart = async () => {
        const res = await axios.get("http://localhost:5001/api/cart");
        setCart(res.data);
    };

    const addToCart = async (productId) => {
        await axios.post("http://localhost:5001/api/cart", {
            productId,
            qty: 1,
        });
        fetchCart();
    };

    const removeFromCart = async (productId) => {
        await axios.delete(`http://localhost:5001/api/cart/${productId}`);
        fetchCart();
    };

    const handleCheckout = async (formData) => {
        const res = await axios.post(
            "http://localhost:5001/api/cart/checkout",
            {
                cartItems: cart.items,
            }
        );
        setReceipt(res.data.receipt);
        setShowCheckout(false);
        fetchCart(); // Refresh cart (should be empty)
    };

    return (
        <div className="app">
            <h1>E-Commerce Mock Cart</h1>
            <Products products={products} addToCart={addToCart} />
            <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                onCheckout={() => setShowCheckout(true)}
            />
            {showCheckout && (
                <Checkout
                    onSubmit={handleCheckout}
                    onClose={() => setShowCheckout(false)}
                />
            )}
            {receipt && (
                <div className="modal">
                    <h2>Receipt</h2>
                    <p>Total: ${receipt.total}</p>
                    <p>Timestamp: {receipt.timestamp}</p>
                    <p>{receipt.message}</p>
                    <button onClick={() => setReceipt(null)}>Close</button>
                </div>
            )}
        </div>
    );
}

export default App;
