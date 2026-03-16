import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Github, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Section */}
        <div className="space-y-6">
          <Link to="/" className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent italic">
            ForYou.
          </Link>
          <p className="text-gray-500 leading-relaxed">
            Premium products curated specifically for your lifestyle. Experience the next generation of e-commerce.
          </p>
          <div className="flex gap-4">
            {[Facebook, Instagram, Twitter, Github].map((Icon, index) => (
              <motion.a 
                key={index}
                whileHover={{ y: -5, color: '#4F46E5' }}
                href="#" 
                className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 transition-colors"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gray-900 font-bold mb-6 text-lg">Shop</h4>
          <ul className="space-y-4 text-gray-500 font-medium">
            <li><Link to="/" className="hover:text-indigo-600 transition-colors">All Products</Link></li>
            <li><Link to="/categories" className="hover:text-indigo-600 transition-colors">Categories</Link></li>
            <li><Link to="/cart" className="hover:text-indigo-600 transition-colors">Featured</Link></li>
            <li><Link to="/" className="hover:text-indigo-600 transition-colors">New Arrivals</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-gray-900 font-bold mb-6 text-lg">Support</h4>
          <ul className="space-y-4 text-gray-500 font-medium">
            <li><Link to="/profile" className="hover:text-indigo-600 transition-colors">My Account</Link></li>
            <li><Link to="/orders" className="hover:text-indigo-600 transition-colors">Order Tracking</Link></li>
            <li><Link to="/" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link></li>
            <li><Link to="/" className="hover:text-indigo-600 transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-gray-900 font-bold mb-6 text-lg">Contact Us</h4>
          <ul className="space-y-4 text-gray-500 font-medium">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-indigo-600" />
              <span>Nashik, Maharashtra, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-indigo-600" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-indigo-600" />
              <span>support@foryou.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm font-medium">
        <p>© {currentYear} ForYou E-Commerce. Built with ❤️ by Tanu.</p>
        <div className="flex gap-8">
          <span className="hover:text-gray-600 cursor-pointer">Security</span>
          <span className="hover:text-gray-600 cursor-pointer">Sitemap</span>
          <span className="hover:text-gray-600 cursor-pointer">English (IN)</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;