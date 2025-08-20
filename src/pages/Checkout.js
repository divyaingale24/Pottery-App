import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { product, quantity, total } = location.state || {};

  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!address || !payment) {
      alert('⚠️ Please fill in all details before placing order.');
      return;
    }

    try {
      setLoading(true);

      // ✅ Send order to backend
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          quantity,
          total,
          address,
          payment
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("✅ Order Saved:", data);

        // Navigate to Thank You page with state
        navigate('/thankyou', { state: { product, quantity, total } });
      } else {
        alert("❌ Failed to place order. Try again.");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("⚠️ Server error. Please check backend.");
    } finally {
      setLoading(false);
    }
  };

  if (!product) {
    return <p>No product selected.</p>;
  }

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>

      {/* Address Section */}
      <div className="checkout-section">
        <h3>Delivery Address</h3>
        <input
          type="text"
          placeholder="Enter your full address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      {/* Payment Section */}
      <div className="checkout-section">
        <h3>Payment Method</h3>
        <div className="payment-options">
          <label>
            <input
              type="radio"
              value="UPI"
              checked={payment === 'UPI'}
              onChange={(e) => setPayment(e.target.value)}
            />
            UPI
          </label>
          <label>
            <input
              type="radio"
              value="Card"
              checked={payment === 'Card'}
              onChange={(e) => setPayment(e.target.value)}
            />
            Card
          </label>
          <label>
            <input
              type="radio"
              value="Cash on Delivery"
              checked={payment === 'Cash on Delivery'}
              onChange={(e) => setPayment(e.target.value)}
            />
            Cash on Delivery
          </label>
        </div>
      </div>

      {/* Order Summary */}
      <div className="checkout-section">
        <h3>Order Summary</h3>
        <div className="order-summary">
          <p><strong>Product:</strong> {product.name}</p>
          <p><strong>Quantity:</strong> {quantity}</p>
          <p><strong>Total Price:</strong> ₹{total}</p>
        </div>
      </div>

      {/* Place Order Button */}
      <div className="checkout-buttons">
        <button onClick={handlePlaceOrder} disabled={loading}>
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
