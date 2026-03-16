// import React, { useState } from 'react';
// import { registerUser } from '../api/authService';
// import { useNavigate, Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { Mail, Lock, User, UserPlus } from 'lucide-react';

// const Register = () => {
//   const [data, setData] = useState({ name: '', email: '', password: '' });
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await registerUser(data);
//       alert("Registration successful! Welcome to ForYou.");
//       navigate('/login');
//     } catch (err) {
//       alert("Registration failed. Email might already exist.");
//     }
//   };

//   return (
//     <div className="min-h-[80vh] flex items-center justify-center p-6">
//       <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
//         className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 w-full max-w-md"
//       >
//         <div className="flex flex-col items-center mb-8">
//           <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-4">
//             <UserPlus size={32} />
//           </div>
//           <h2 className="text-3xl font-black text-gray-900">Create Account</h2>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="relative">
//             <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input type="text" placeholder="Full Name" className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500"
//               onChange={(e) => setData({...data, name: e.target.value})} required />
//           </div>
//           <div className="relative">
//             <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input type="email" placeholder="Email" className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500"
//               onChange={(e) => setData({...data, email: e.target.value})} required />
//           </div>
//           <div className="relative">
//             <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input type="password" placeholder="Password" className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500"
//               onChange={(e) => setData({...data, password: e.target.value})} required />
//           </div>
//           <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
//             Sign Up
//           </button>
//         </form>
//         <p className="text-center mt-6 text-gray-500">
//           Already have an account? <Link to="/login" className="text-indigo-600 font-bold">Login</Link>
//         </p>
//       </motion.div>
//     </div>
//   );
// };

// export default Register;
import React, { useState } from 'react';
import { registerUser } from '../api/authService';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, UserPlus, ArrowRight } from 'lucide-react';

const Register = () => {
  const [data, setData] = useState({ name: '', email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await registerUser(data);
      alert("Registration successful! Welcome to ForYou.");
      navigate('/login');
    } catch (err) {
      console.error(err);
      alert("Registration failed. This email might already be in use.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-6 bg-[#F8FAFC]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 border border-gray-100 w-full max-w-md"
      >
        {/* Header Section */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-indigo-200">
            <UserPlus size={32} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Create Account</h2>
          <p className="text-gray-400 font-medium text-sm mt-1">Experience shopping like never before.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Full Name" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent outline-none focus:border-indigo-500 focus:bg-white transition-all font-medium text-gray-700"
              onChange={(e) => setData({...data, name: e.target.value})} 
              required 
            />
          </div>

          {/* Email Address */}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent outline-none focus:border-indigo-500 focus:bg-white transition-all font-medium text-gray-700"
              onChange={(e) => setData({...data, email: e.target.value})} 
              required 
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-transparent outline-none focus:border-indigo-500 focus:bg-white transition-all font-medium text-gray-700"
              onChange={(e) => setData({...data, password: e.target.value})} 
              required 
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 mt-4 active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {isSubmitting ? "Creating Account..." : "Sign Up"}
            {!isSubmitting && <ArrowRight size={18} />}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center mt-8 text-gray-500 text-sm font-medium">
          Already have an account? <Link to="/login" className="text-indigo-600 font-extrabold hover:underline">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;