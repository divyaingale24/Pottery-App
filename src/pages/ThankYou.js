import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ThankYou.css";

const ThankYou = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { product, quantity, total } = location.state || {};

  return (
    <div className="thankyou-page">
      <div className="thankyou-card">
        {/* ✅ Animated Tick */}
        <div className="success-animation">
          <svg
            className="checkmark"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 52 52"
          >
            <circle
              className="checkmark-circle"
              cx="26"
              cy="26"
              r="25"
              fill="none"
            />
            <path
              className="checkmark-tick"
              fill="none"
              d="M16 26 L22 32 L36 18"
            />
          </svg>
        </div>

        <h2>🎉 Thank You for Your Order!</h2>
        <p>Your order has been placed successfully.</p>

        {product && (
          <div className="order-details">
            <h3>Order Summary</h3>
            <img
              src={product.image}
              alt={product.name}
              className="order-image"
            />
            <p>
              <strong>Product:</strong> {product.name}
            </p>
            <p>
              <strong>Quantity:</strong> {quantity}
            </p>
            <p>
              <strong>Total Paid:</strong> ₹{total}
            </p>
          </div>
        )}

        <button className="back-home" onClick={() => navigate("/")}>
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
};

export default ThankYou;
