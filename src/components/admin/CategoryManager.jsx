import React, { useEffect, useState } from 'react';
import { getAllCategories, createCategory } from '../../api/categoryService';
import { Plus, Tag, Loader2, Layers } from 'lucide-react';

const CategoryManager = () => {
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { 
    loadCats(); 
  }, []);

  const loadCats = async () => {
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (err) {
      console.error("Failed to load categories", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = newName.trim();

    // 1. Validation: Prevent empty or duplicate names locally first
    if (!trimmedName) return;
    if (categories.some(cat => cat.name.toLowerCase() === trimmedName.toLowerCase())) {
      alert("This category already exists!");
      return;
    }

    setLoading(true);
    try {
      // Pass an object if your backend expects { "name": "..." }
      await createCategory({ name: trimmedName }); 
      setNewName('');
      await loadCats(); // Refresh list
    } catch (err) { 
      alert("Error adding category. Make sure the backend is running."); 
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-gray-900">
          Manage <span className="text-indigo-600">Categories</span>
        </h1>
        <p className="text-gray-500 mt-2">Create and organize product groupings</p>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 sticky top-10">
            <div className="flex items-center gap-2 mb-6 text-indigo-600 font-bold">
              <Layers size={20} />
              <span>Create New</span>
            </div>
            
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Category Name</label>
            <input 
              type="text" 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full mt-2 p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium border-none"
              placeholder="e.g. Smartphones"
              required
            />
            
            <button 
              disabled={loading || !newName.trim()} 
              className="w-full mt-6 bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-gray-200"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Plus size={20} />}
              Add Category
            </button>
          </form>
        </div>

        {/* Right: List */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between mb-4 px-2">
            <span className="text-sm font-bold text-gray-400 uppercase">Existing Categories ({categories.length})</span>
          </div>
          
          {categories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.map(cat => (
                <div 
                  key={cat.id} 
                  className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm group hover:border-indigo-400 transition-all cursor-default"
                >
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Tag size={18} />
                  </div>
                  <span className="font-bold text-gray-700 text-lg">{cat.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
              <p className="text-gray-400 font-medium">No categories found. Start by adding one!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryManager;