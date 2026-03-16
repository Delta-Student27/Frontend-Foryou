import React, { useEffect, useState } from 'react';
import { getAllProducts, deleteProduct } from '../../api/productService';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [deletingId, setDeletingId] = useState(null); // Track which item is deleting

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    getAllProducts()
      .then(setProducts)
      .catch(err => console.error("Error fetching products:", err));
  };

  const handleDelete = async (id) => {
    // NO window.confirm here - starts immediately
    setDeletingId(id); // Set loading state for this specific row
    try {
      await deleteProduct(id);
      // Remove from state immediately after successful backend call
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      // If backend fails (500 error), show the reason
      alert("Backend Error: Database is blocking this delete. This usually happens if the product is in a User's Cart.");
    } finally {
      setDeletingId(null); // Reset loading state
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-black text-gray-900">Admin <span className="text-indigo-600">Dashboard</span></h2>
          <p className="text-gray-500">Manage your catalog and stock levels</p>
        </div>
        <Link 
          to="/admin/add" 
          className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-600 transition-all shadow-lg active:scale-95"
        >
          <Plus className="w-5 h-5" /> New Product
        </Link>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-8 py-6 font-bold text-gray-600">Product</th>
              <th className="px-8 py-6 font-bold text-gray-600">Stock</th>
              <th className="px-8 py-6 font-bold text-gray-600">Price</th>
              <th className="px-8 py-6 font-bold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-5 flex items-center gap-4">
                    <img 
                      src={p.imageUrl} 
                      className="w-14 h-14 rounded-2xl object-cover border border-gray-100 shadow-sm" 
                      alt={p.name} 
                    />
                    <span className="font-bold text-gray-800 text-lg">{p.name}</span>
                  </td>
                  <td className="px-8 py-5 font-medium text-gray-600">
                    <span className={`px-3 py-1 rounded-full text-sm ${p.stock > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                      {p.stock} units
                    </span>
                  </td>
                  <td className="px-8 py-5 font-black text-indigo-600 text-lg">₹{p.price}</td>
                  <td className="px-8 py-5">
                    <div className="flex gap-2">
                      <button className="p-3 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleDelete(p.id)}
                        disabled={deletingId === p.id}
                        className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all group disabled:opacity-50"
                      >
                        {deletingId === p.id ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <Trash2 className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-8 py-20 text-center text-gray-400 font-medium">
                  No products available in the catalog.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;