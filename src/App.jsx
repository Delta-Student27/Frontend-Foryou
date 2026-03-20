import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// CRITICAL FIX: App.jsx is in the 'src' folder, so 'context' is right next to it.
// We only need ONE dot.
import { AuthProvider, useAuth } from "./context/AuthContext";

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Dashboard from './pages/admin/Dashboard';
import AddProduct from './pages/admin/AddProduct';

// Components
import CategoryManager from './components/admin/CategoryManager';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

// Protected Route Logic
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="h-screen flex items-center justify-center font-bold text-indigo-600 italic">ForYou...</div>;
  
  if (!user) return <Navigate to="/login" />;

  // Checks for the exact ROLE_ADMIN string from your backend
  if (adminOnly && user.role !== 'ROLE_ADMIN') {
    return <Navigate to="/" />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider> {/* Now AuthProvider is correctly imported above */}
      <Router>
        <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
          <Navbar />
          
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* User Routes */}
              <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedRoute adminOnly={true}>
                  <Dashboard />
                </ProtectedRoute>
              } />
              
              <Route path="/admin/categories" element={
                <ProtectedRoute adminOnly={true}>
                  <CategoryManager />
                </ProtectedRoute>
              } />
              <Route 
                path="/orders" 
                element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                } 
              />

              <Route path="/admin/add" element={
                <ProtectedRoute adminOnly={true}>
                  <AddProduct />
                </ProtectedRoute>
              } />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;