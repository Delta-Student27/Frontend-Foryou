import React, { useEffect, useState } from 'react';
import { getMyOrders } from '../api/orderService';
import { Package, Clock, CheckCircle } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  // useEffect(() => {
  //   getMyOrders().then(setOrders).catch(console.error);
  // }, []);

  useEffect(() => {
  getMyOrders()
    .then(data => {
      console.log("🔥 ORDERS RESPONSE:", data);
      setOrders(data);
    })
    .catch(console.error);
}, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-black mb-8 text-gray-900">Your <span className="text-indigo-600">Orders</span></h2>
      
      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[2rem] border-2 border-dashed border-gray-100">
          <Package className="mx-auto text-gray-300 mb-4" size={48} />
          <p className="text-gray-400 font-bold">You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-4 border-b border-gray-50 pb-4">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID</p>
                  <p className="font-black text-gray-700">#ORD-{order.id}</p>
                </div>
                <div className="text-right">
                   <span className="px-4 py-1 bg-green-50 text-green-600 rounded-full text-sm font-bold flex items-center gap-2">
                    <CheckCircle size={14} /> {order.status || 'Processing'}
                   </span>
                </div>
              </div>
              
              {/* List items in this order */}
              {/* <div className="space-y-4">
                {order.orderItems?.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm font-medium">
                    <span className="text-gray-600">{item.product.name} x {item.quantity}</span>
                    <span className="text-gray-900 font-bold">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div> */}
              <div className="space-y-4">
              {order.orderItems?.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm font-medium">
                    <span className="text-gray-600">
                      {item.product.name} x {item.quantity}
                    </span>
                    <span className="text-gray-900 font-bold">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center">
                <span className="font-bold text-gray-400">Total Amount</span>
                <span className="text-2xl font-black text-indigo-600">₹{order.totalAmount}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;