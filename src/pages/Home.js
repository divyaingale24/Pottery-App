import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import pottery1 from '../assets/pottery-vase.png';
import pottery2 from '../assets/handmade vese.png';
import pottery3 from '../assets/earthen-mug.jpg';
import pottery4 from '../assets/water-pot.webp';

const Home = () => {
  const navigate = useNavigate();

  const products = [
    {
      name: 'Pottery Vase',
      image: pottery1,
      price: 499,
    },
    {
      name: 'Decor Bowl',
      image: pottery2,
      price: 699,
    },
    {
      name: 'Earthen Mug',
      image: pottery3,
      price: 349,
    },
    {
      name: 'Water Pot',
      image: pottery4,
      price: 799,
    },
  ];

  const handleViewProduct = (product) => {
    navigate('/product', { state: { product } });
  };

  return (
    <div className="home-container">
      <h1>Welcome to Pottery Vibes</h1>
      <p>Discover handcrafted beauty from skilled artisans.</p>

      <div className="product-list">
        {products.map((product, index) => (
          <div
            key={index}
            className="product-card"
            onClick={() => handleViewProduct(product)}
          >
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
