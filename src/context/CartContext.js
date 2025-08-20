import React, { createContext, useContext, useState } from "react";

// Create context
const CartContext = createContext();

// Custom hook to use CartContext
export const useCart = () => useContext(CartContext);

// Provider component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [order, setOrder] = useState(null); // ✅ for ThankYou & Checkout

  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, clearCart, order, setOrder }}
    >
      {children}
    </CartContext.Provider>
  );
};
