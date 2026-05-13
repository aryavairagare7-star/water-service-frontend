// import React, { useEffect, useState } from "react";
// import { getMyOrders } from "../api/orderApi";
// import { toast } from "react-toastify";

// const OrderHistory = () => {
//   const [orders, setOrders] = useState([]);
//   const userId = localStorage.getItem("userId");

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const fetchOrders = async () => {
//     try {
//       const res = await getMyOrders(userId);
//       setOrders(res.data);
//     } catch (err) {
//       toast.error("Failed to load orders");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h2>My Orders 📦</h2>

//       {orders.length === 0 ? (
//         <p>No orders yet</p>
//       ) : (
//         orders.map(order => (
//           <div key={order.id} className="card p-3 mb-3">

//             <h5>Order ID: {order.id}</h5>
//             <p>Status: {order.status}</p>
//             <p>Total: ₹ {order.totalAmount}</p>

//             <h6>Items:</h6>

//             {order.items?.length > 0 ? (
//               order.items.map(item => (
//                 <div key={item.id}>
//                   Product ID: {item.productId} | Qty: {item.quantity} | ₹ {item.price}
//                 </div>
//               ))
//             ) : (
//               <p>No items</p>
//             )}

//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default OrderHistory;

import React, { useEffect, useState } from "react";
import { getMyOrders } from "../api/orderApi";
import { toast } from "react-toastify";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      const res = await getMyOrders(userId);
      setOrders(res.data);
    } catch {
      toast.error("Failed to load orders");
    }
  };

  return (
    <div className="container mt-4">
      <h2>My Orders 📦</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="card p-4 mb-3 shadow-sm">
            <h5>Order ID: <span className="text-primary">{order.id}</span></h5>
            <p>Status: <span className={`badge ${order.status === "Delivered" ? "bg-success" : "bg-warning"}`}>{order.status}</span></p>
            <p>Total: ₹ {order.totalAmount}</p>
            <h6>Items:</h6>
            {order.items?.length > 0 ? order.items.map(item => (
              <div key={item.id} className="ms-3">
                Product ID: {item.productId} | Qty: {item.quantity} | ₹ {item.price}
              </div>
            )) : <p>No items</p>}
          </div>
        ))
      )}
    </div>
  );
};

export default OrderHistory;