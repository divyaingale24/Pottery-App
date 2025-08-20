import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Splash from './pages/Splash';
import Home from './pages/Home';
import Product from './pages/Product';
import ThankYou from './pages/ThankYou';
import Checkout from './pages/Checkout';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="App">
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/home" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/thankyou" element={<ThankYou />} />
        </Routes>
      </div>
    </CartProvider>
  );
}

export default App;
