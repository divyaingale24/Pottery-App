import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Product.css';

const Product = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  const [quantity, setQuantity] = useState(1);
  const [total, setTotal] = useState(product?.price || 0);

  if (!product) {
    return <p>No product selected.</p>;
  }

  const handleQuantityChange = (event) => {
    const qty = parseInt(event.target.value) || 1;
    setQuantity(qty);
    setTotal(qty * product.price);
  };

  const handleAddToCart = () => {
    alert(`${product.name} added to cart!`);
  };

  // ✅ Instead of going to ThankYou directly, go to Checkout
  const handlePlaceOrder = () => {
    navigate('/checkout', {
      state: {
        product,
        quantity,
        total
      }
    });
  };

  return (
    <div className="product-page">
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} className="product-image" />
      <p><strong>Price:</strong> ₹{product.price}</p>

      <label>
        Quantity:
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={handleQuantityChange}
        />
      </label>

      <p><strong>Total Price:</strong> ₹{total}</p>

      <div className="product-buttons">
        <button onClick={handleAddToCart}>Add to Cart</button>
        <button onClick={handlePlaceOrder}>Place Order</button>
      </div>
    </div>
  );
};

export default Product;
