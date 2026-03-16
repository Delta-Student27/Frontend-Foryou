import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { addProduct, getAllCategories } from '../../api/productService';
import { ArrowLeft, Upload, Package, IndianRupee, Layers, FileText } from 'lucide-react';

const AddProduct = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: ''
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    // Load categories for the dropdown
    getAllCategories()
      .then(setCategories)
      .catch(err => console.error("Failed to load categories", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('stock', formData.stock);
    data.append('categoryId', formData.categoryId);
    data.append('image', image);

    try {
      await addProduct(data);
      alert("Product added successfully!");
      navigate('/admin'); // Redirect back to Dashboard
    } catch (error) {
      console.error("Submission failed", error);
      alert("Failed to add product. Check backend logs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <button 
        onClick={() => navigate('/admin')}
        className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-8 font-medium transition-colors"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100">
        <header className="mb-10">
          <h2 className="text-3xl font-black text-gray-900">Add New <span className="text-indigo-600">Product</span></h2>
          <p className="text-gray-500">Create a new item in your store catalog</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Image Upload Area */}
          <div className="group relative">
            <label className="block text-sm font-bold text-gray-700 mb-3 ml-1">Product Image</label>
            <div className={`relative h-64 rounded-3xl border-2 border-dashed transition-all flex flex-col items-center justify-center overflow-hidden ${preview ? 'border-indigo-600' : 'border-gray-200 hover:border-indigo-400 bg-gray-50'}`}>
              {preview ? (
                <img src={preview} className="w-full h-full object-cover" alt="Preview" />
              ) : (
                <div className="text-center p-6">
                  <Upload className="mx-auto text-gray-400 mb-3" size={40} />
                  <p className="text-sm font-bold text-gray-500">Click to upload product image</p>
                </div>
              )}
              <input 
                type="file" 
                onChange={handleImageChange}
                required
                className="absolute inset-0 opacity-0 cursor-pointer" 
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Product Name */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                <Package size={16} className="text-indigo-500" /> Name
              </label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g. iPhone 15 Pro"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-medium"
              />
            </div>

            {/* Category Selection */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                <Layers size={16} className="text-indigo-500" /> Category
              </label>
              <select 
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-medium appearance-none"
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                <IndianRupee size={16} className="text-indigo-500" /> Price
              </label>
              <input 
                type="number" 
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                placeholder="0.00"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-medium"
              />
            </div>

            {/* Stock */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-700 ml-1">
                <FileText size={16} className="text-indigo-500" /> Stock Units
              </label>
              <input 
                type="number" 
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                required
                placeholder="e.g. 50"
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-medium"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700 ml-1">Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-medium"
              placeholder="Write something about this product..."
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-lg hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50"
          >
            {loading ? 'Saving Product...' : 'Publish Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;