import React, { useEffect, useState } from 'react';
import { getMyCart, removeFromCart, clearCart } from '../api/cartService';
//import { placeOrder } from '../api/orderService'; // Added order service
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Loader2, CreditCard } from 'lucide-react';
import { createRazorpayOrder, placeOrder , verifyPayment} from '../api/orderService';
const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const data = await getMyCart();
      setCart(data);
    } catch (err) {
      console.error("Failed to fetch cart", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      fetchCart(); // Refresh cart data
    } catch (err) {
      console.error(err);
      alert("Could not remove item");
    }
  };

  // const handleCheckout = async () => {
  //   if (cart.items.length === 0) return;
    
  //   setCheckoutLoading(true);
  //   try {
  //     await placeOrder();
  //     // On success, the backend clears the cart automatically
  //     alert("Order placed successfully! 🎉");
  //     navigate('/orders'); // Redirect to orders visibility page
  //   } catch (err) {
  //     console.error("Checkout failed", err);
  //     alert("Checkout failed. Please try again.");
  //   } finally {
  //     setCheckoutLoading(false);
  //   }
  // };

//  const handleCheckout = async () => {
//   setCheckoutLoading(true);

//   try {
//     // 1️⃣ First create order in DB
//     const orderData = await placeOrder();

//     // 🔥 make sure backend returns orderId
//     const orderId = orderData.id;

//     // 2️⃣ Call payment API with orderId
//     const paymentResponse = await createRazorpayOrder(orderId);

//     // paymentResponse should contain Razorpay orderId
//     const options = {
//       key: "rzp_test_SITac4XGrv2JpD",
//       amount: paymentResponse.amount,
//       currency: "INR",
//       name: "ForYou Store",
//       description: "Order Payment",
//       order_id: paymentResponse.razorpayOrderId,

//       handler: async function (response) {
//         console.log(response);

//         // optional: call verify API here

//         navigate('/orders');
//       }
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();

//   } catch (error) {
//     console.error(error);
//   } finally {
//     setCheckoutLoading(false);
//   }
// };

// const handleCheckout = async () => {
//   setCheckoutLoading(true);

//   try {
//     // ❌ DO NOT CALL placeOrder here

//     // 1️⃣ First create temporary order ID (optional later improve)
//     const orderData = await placeOrder(); // 👉 keep for now
//     const orderId = orderData.id;

//     // 2️⃣ Create Razorpay order
//     const payment = await createRazorpayOrder(orderId);

//     const options = {
//       key: "rzp_test_SITac4XGrv2JpD",
//       amount: payment.amount,
//       currency: "INR",
//       order_id: payment.razorpayOrderId,

//       handler: async function (response) {
//         console.log(response);

//         // 🔥 VERIFY PAYMENT
//         await verifyPayment({
//           razorpay_order_id: response.razorpay_order_id,
//           razorpay_payment_id: response.razorpay_payment_id,
//           razorpay_signature: response.razorpay_signature
//         });

//         navigate('/orders');
//       }
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();

//   } catch (err) {
//     console.error(err);
//   } finally {
//     setCheckoutLoading(false);
//   }
// };

const handleCheckout = async () => {
  setCheckoutLoading(true);

  try {
    console.log("STEP 1: placing order");

    const orderData = await placeOrder();
    console.log("Order created:", orderData);

    const orderId = orderData.id;

    console.log("STEP 2: creating payment");

    const payment = await createRazorpayOrder(orderId);
    console.log("Payment response:", payment);

    const options = {
      key: "rzp_test_SITac4XGrv2JpD",
      amount: payment.amount,
      currency: "INR",
      order_id: payment.razorpayOrderId,

      handler: async function (response) {
        console.log("Payment success:", response);

        await verifyPayment({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature
        });

        navigate('/orders');
      }
    };

    console.log("Opening Razorpay...");

    const rzp = new window.Razorpay(options);
    rzp.open();

  } catch (err) {
    console.error("FULL ERROR:", err); // 🔥 IMPORTANT
  } finally {
    setCheckoutLoading(false);
  }
};

  const calculateTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <Loader2 className="animate-spin text-indigo-600 mb-4" size={48} />
      <p className="text-gray-500 font-bold">Loading your cart...</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-black text-gray-900 mb-8">Your <span className="text-indigo-600">Shopping Cart</span></h2>

      {!cart || cart.items.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[2.5rem] border-2 border-dashed border-gray-100">
          <ShoppingBag className="mx-auto text-gray-200 mb-4" size={64} />
          <p className="text-xl font-bold text-gray-400 mb-6">Your cart is empty</p>
          <Link to="/" className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-gray-900 transition-all inline-block">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm flex items-center gap-6 group">
                <img src={item.product.imageUrl} alt={item.product.name} className="w-24 h-24 rounded-2xl object-cover border border-gray-100 shadow-sm" />
                <div className="flex-1">
                  <h3 className="text-xl font-black text-gray-800">{item.product.name}</h3>
                  <p className="text-indigo-600 font-bold">₹{item.product.price}</p>
                  <p className="text-gray-400 text-sm font-medium">Qty: {item.quantity}</p>
                </div>
                <button 
                  onClick={() => handleRemove(item.product.id)}
                  className="p-4 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            ))}
            
            <button 
              onClick={() => { clearCart(); fetchCart(); }}
              className="text-gray-400 font-bold text-sm hover:text-red-500 transition-colors ml-4"
            >
              Clear Cart
            </button>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 text-white p-8 rounded-[2.5rem] sticky top-10 shadow-xl shadow-indigo-100">
              <h3 className="text-2xl font-black mb-8 flex items-center gap-2">
                <CreditCard /> Summary
              </h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400 font-bold">
                  <span>Subtotal</span>
                  <span>₹{calculateTotal()}</span>
                </div>
                <div className="flex justify-between text-gray-400 font-bold">
                  <span>Shipping</span>
                  <span className="text-green-400">FREE</span>
                </div>
                <div className="h-px bg-gray-800 my-4"></div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-3xl font-black text-indigo-400">₹{calculateTotal()}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={checkoutLoading}
                className="w-full bg-indigo-500 hover:bg-indigo-400 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50"
              >
                {checkoutLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>Place Order<ArrowRight size={20} /></>
                )}
              </button>
              
              <p className="text-center text-gray-500 text-xs mt-6 font-bold uppercase tracking-widest">
                Secure Checkout Powered by ForYou.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;