import API from './axiosConfig';

// 1. Place the order in the DB first (Matches OrderController)
export const placeOrder = async () => {
    const response = await API.post('/orders/place');
    return response.data; // This returns the Order object with the ID
};

// 2. Create Razorpay Order (Matches PaymentController.createPayment)
export const createRazorpayOrder = async (orderId) => {
    const response = await API.post(`/payment/create?orderId=${orderId}`);
    return response.data; // This returns the Razorpay Order ID string
};  

// 3. Verify Payment (Matches PaymentController.verifyPayment)
export const verifyRazorpayPayment = async (paymentDetails) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = paymentDetails;
    
    const response = await API.post(
        `/payment/verify?razorpay_order_id=${razorpay_order_id}&razorpay_payment_id=${razorpay_payment_id}&razorpay_signature=${razorpay_signature}`
    );
    return response.data;
};