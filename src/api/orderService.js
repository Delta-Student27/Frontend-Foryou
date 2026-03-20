import API from './axiosConfig';

/**
 * GET: Fetch all orders for the currently logged-in user.
 * Endpoint: GET http://localhost:8089/api/orders/my-orders
 */
export const getMyOrders = async () => {
    try {
        const response = await API.get('/orders');
        return response.data;
    } catch (error) {
        console.error("Error fetching personal orders:", error.response?.data || error.message);
        throw error;
    }
};

/**
 * POST: Convert the current cart into a permanent order.
 * Endpoint: POST http://localhost:8089/api/orders/place
 */
export const placeOrder = async () => {
    try {
        // We pass an empty body because the backend identifies the user via JWT
        const response = await API.post('/orders/place', {});
        return response.data;
    } catch (error) {
        console.error("Checkout failed:", error.response?.data || error.message);
        throw error;
    }
};
export const createRazorpayOrder = async (orderId) => {
  const response = await API.post(`/payment/create?orderId=${orderId}`);
  return response.data;
};
// export const verifyPayment = async (data) => {
//   const response = await API.post('/payment/verify', null, {
//     params: data
//   });
//   return response.data;
// };

export const verifyPayment = async (data) => {
    try {
        const response = await API.post('/payment/verify', null, {
            params: {
                razorpay_order_id: data.razorpay_order_id,
                razorpay_payment_id: data.razorpay_payment_id,
                razorpay_signature: data.razorpay_signature
            }
        });

        return response.data;
    } catch (error) {
        console.error("Payment verification failed:", error.response?.data || error.message);
        throw error;
    }
};

/**
 * GET: (Admin Only) Fetch every order in the database.
 * Endpoint: GET http://localhost:8089/api/orders/admin/all
 */
export const getAllAdminOrders = async () => {
    try {
        const response = await API.get('/orders/admin/all');
        return response.data;
    } catch (error) {
        console.error("Admin order fetch failed:", error.response?.data || error.message);
        throw error;
    }
};