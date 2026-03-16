import React from 'react';
import { Upload, X } from 'lucide-react';

const ProductForm = ({ onSubmit, categories }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6 bg-white p-8 rounded-3xl border border-gray-100 shadow-xl max-w-2xl mx-auto">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-600">Product Name</label>
          <input name="name" type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none" required />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-600">Category</label>
          <select name="categoryId" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none">
            {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-600">Description</label>
        <textarea name="description" className="w-full px-4 py-3 rounded-xl border border-gray-200 h-32 outline-none" />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-600">Price (₹)</label>
          <input name="price" type="number" step="0.01" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-600">Stock Quantity</label>
          <input name="stock" type="number" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none" />
        </div>
      </div>

      <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-indigo-400 transition-colors group">
        <input name="image" type="file" id="file-upload" className="hidden" accept="image/*" required />
        <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-2">
          <Upload className="w-8 h-8 text-gray-400 group-hover:text-indigo-500 transition-colors" />
          <span className="text-gray-500 font-medium">Click to upload product image</span>
        </label>
      </div>

      <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">
        Create Product
      </button>
    </form>
  );
};

export default ProductForm;