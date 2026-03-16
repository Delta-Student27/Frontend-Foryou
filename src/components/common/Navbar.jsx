import React from 'react';
import { Link } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
import { useAuth } from "../../context/AuthContext";
import { ShoppingCart, User, LayoutDashboard, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, handleLogout } = useAuth();

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      <Link to="/" className="text-2xl font-black text-indigo-600">ForYou.</Link>
      
      <div className="flex items-center gap-8 font-medium text-gray-600">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <Link to="/orders" className="hover:text-indigo-600">Orders</Link>

        {/* ADMIN ONLY LINK - This will now show up for you! */}
        {user && user.role === 'ROLE_ADMIN' && (
          <Link 
            to="/admin" 
            className="flex items-center gap-1 text-indigo-600 font-bold bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100 transition-all hover:bg-indigo-600 hover:text-white"
          >
            <LayoutDashboard size={18} />
            Admin Panel
          </Link>
        )}
      </div>

      <div className="flex items-center gap-5">
        <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ShoppingCart size={22} />
        </Link>
        <Link to="/profile" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <User size={22} />
        </Link>
        {user && (
          <button onClick={handleLogout} className="p-2 text-red-500 hover:bg-red-50 rounded-full">
            <LogOut size={22} />
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;