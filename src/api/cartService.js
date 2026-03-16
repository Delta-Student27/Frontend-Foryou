import API from './axiosConfig';

/**
 * Fetch the logged-in user's cart.
 */
export const getMyCart = async () => {
    try {
        const response = await API.get('/cart');
        return response.data;
    } catch (error) {
        console.error("Error fetching cart:", error.response?.data || error.message);
        throw error;
    }
};

/**
 * Add a product to the cart.
 */
export const addToCart = async (productId, quantity = 1) => {
    try {
        // Using the 'params' config is cleaner than string templates
        const response = await API.post('/cart/add', null, {
            params: { productId, quantity }
        });
        return response.data;
    } catch (error) {
        console.error("Error adding to cart:", error.response?.data || error.message);
        throw error;
    }
};

/**
 * Remove a specific product from the cart.
 */
export const removeFromCart = async (productId) => {
    try {
        const response = await API.post('/cart/remove', null, {
            params: { productId }
        });
        return response.data;
    } catch (error) {
        console.error("Error removing from cart:", error.response?.data || error.message);
        throw error;
    }
};

/**
 * Clear the entire cart.
 */
export const clearCart = async () => {
    try {
        const response = await API.post('/cart/clear');
        return response.data;
    } catch (error) {
        console.error("Error clearing cart:", error.response?.data || error.message);
        throw error;
    }
};