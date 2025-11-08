import React from "react";

function Cart({ cart, removeFromCart, onCheckout }) {
    return (
        <div className="cart">
            <h2>Cart</h2>
            {cart.items.length === 0 ? (
                <p>Cart is empty</p>
            ) : (
                <>
                    {cart.items.map((item) => (
                        <div key={item.productId} className="cart-item">
                            <p>
                                {item.name} - Qty: {item.quantity} - Subtotal: $
                                {item.subtotal}
                            </p>
                            <button
                                onClick={() => removeFromCart(item.productId)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <p>Total: ${cart.total}</p>
                    <button onClick={onCheckout}>Checkout</button>
                </>
            )}
        </div>
    );
}

export default Cart;
