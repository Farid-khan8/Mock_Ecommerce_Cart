import React from "react";

function Products({ products, addToCart }) {
    return (
        <div className="products">
            <h2>Products</h2>
            <div className="grid">
                {products.map((product) => (
                    <div key={product.id} className="product">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="product-image"
                        />
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <p>${product.price}</p>
                        <button onClick={() => addToCart(product.id)}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Products;
