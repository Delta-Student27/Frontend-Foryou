import React, { useEffect, useState } from 'react';
import { getAllProducts } from '../api/productService';
import { addToCart } from '../api/cartService';
import ProductCard from '../components/user/ProductCard';
import { motion } from 'framer-motion';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProducts().then(setProducts);
  }, []);

  const handleAddToCart = async (id) => {
    try {
      await addToCart(id, 1);
      alert("Added to cart!");
    } catch (err) {
      alert("Failed to add to cart. Are you logged in?");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <motion.header 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="mb-16 text-center"
      >
        <h1 className="text-6xl font-black text-gray-900 mb-4 tracking-tight">
          Find what's <span className="text-indigo-600">ForYou.</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Discover our curated collection of premium products, delivered straight to your door.
        </p>
      </motion.header>

      {/* Product Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <ProductCard product={product} onAddToCart={handleAddToCart} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Home;