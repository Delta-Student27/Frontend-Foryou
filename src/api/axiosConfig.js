import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8080/api', 
});

// Request Interceptor: Attach JWT to every request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    
    // Check if token exists and is not the string "null"
    if (token && token !== "null" && token !== "undefined") {
        config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Response Interceptor: If token expires, log user out
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Optional: window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default API;