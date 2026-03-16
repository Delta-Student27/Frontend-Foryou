import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, ShieldCheck, LogOut } from 'lucide-react';

const Profile = () => {
  const { user, handleLogout } = useAuth();

  return (
    <div className="max-w-2xl mx-auto py-16 px-6">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="bg-white rounded-[3rem] p-12 shadow-2xl border border-gray-50 text-center"
      >
        <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white shadow-xl">
          <User className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-8">Your Profile</h2>
        
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
            <Mail className="text-indigo-600" />
            <div className="text-left"><p className="text-xs text-gray-400 uppercase font-bold">Email</p><p className="font-bold">{user?.email}</p></div>
          </div>
          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
            <ShieldCheck className="text-indigo-600" />
            <div className="text-left"><p className="text-xs text-gray-400 uppercase font-bold">Role</p><p className="font-bold text-indigo-600">{user?.role}</p></div>
          </div>
        </div>

        <button onClick={handleLogout} className="flex items-center justify-center gap-2 w-full py-4 text-red-500 font-bold border-2 border-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all">
          <LogOut className="w-5 h-5" /> Sign Out
        </button>
      </motion.div>
    </div>
  );
};

export default Profile;