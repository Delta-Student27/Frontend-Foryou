import API from './axiosConfig';

// Get all products
export const getAllProducts = async () => {
    const response = await API.get('/products');
    return response.data;
};

// Admin: Add product
export const addProduct = async (formData) => {
    const response = await API.post('/products/add', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

// Admin: Delete product
export const deleteProduct = async (id) => {
    const response = await API.delete(`/products/${id}`);
    return response.data;
};

// Admin: Get categories
export const getAllCategories = async () => {
    const response = await API.get('/categories');
    return response.data;
};