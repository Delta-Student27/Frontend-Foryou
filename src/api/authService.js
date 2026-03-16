import API from './axiosConfig';

export const registerUser = async (userData) => {
    // userData: { name, email, password, role }
    const response = await API.post('/auth/register', userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await API.post('/auth/login', credentials);
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('token');
    // Force a page reload to clear AuthContext state
    window.location.href = '/login';
};