import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Splash.css';
import logo from '../assets/Pottery logo.png';

const Splash = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [showEmailInput, setShowEmailInput] = useState(false);

  const handleLogin = () => navigate('/home');

  const handleSignUpClick = () => {
    setShowEmailInput(true);
  };

  const handleSubmitEmail = () => {
    if (!email.trim()) {
      alert('Please enter your email ID');
      return;
    }
    // You can optionally store this in localStorage or Context
    navigate('/home');
  };

  return (
    <motion.div
      className="splash-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <img src={logo} alt="Pottery Logo" className="splash-logo" />
      <h1 className="splash-title">Pottery Art Studio</h1>

      <div className="splash-buttons">
        <button onClick={handleLogin}>Login</button>

        {!showEmailInput ? (
          <button onClick={handleSignUpClick} className="signup">
            Sign Up
          </button>
        ) : (
          <div className="signup-section">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="email-input"
            />
            <button onClick={handleSubmitEmail}>Submit</button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Splash;
