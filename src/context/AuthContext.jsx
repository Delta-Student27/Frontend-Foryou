import React, { createContext, useState, useEffect, useContext } from 'react';
import { loginUser, logout } from '../api/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const decodeToken = (token) => {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const payload = JSON.parse(window.atob(base64));
            
            console.log("Decoded JWT Payload:", payload); // Debugging

            return { 
                email: payload.sub, 
                role: payload.role // This matches the "role" key in JwtUtil
            };
        } catch (error) {
            console.error("Token decoding failed", error);
            return null;
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            const userData = decodeToken(token);
            if (userData) {
                setUser(userData);
            } else {
                localStorage.removeItem('token');
            }
        }
        setLoading(false);
    }, []);

    const login = async (credentials) => {
        const data = await loginUser(credentials);
        if (data.token) {
            const userData = decodeToken(data.token);
            setUser(userData);
        }
        return data;
    };

    const handleLogout = () => {
        logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, handleLogout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);