import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ProductShowcase from '../components/ProductShowcase';
import { useLocation } from 'react-router-dom';

const HomePage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const elem = document.getElementById(location.hash.substring(1));
      if (elem) {
        setTimeout(() => {
          elem.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <ProductShowcase />
    </>
  );
};

export default HomePage;