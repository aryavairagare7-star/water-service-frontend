// import React, { useEffect, useState } from "react";
// import { getRetailerOrders, getRetailerPayments } from "../api/retailerApi";
// import RetailerProducts from "../components/retailer/RetailerProducts";
// import { toast } from "react-toastify";
// import API from "../api/axios"; // ✅ Make sure to import API

// const RetailerDashboard = () => {
//   const [orders, setOrders] = useState([]);
//   const [payments, setPayments] = useState([]);
//   const [userName, setUserName] = useState(""); // ✅ Store retailer name

//   const fetchData = async () => {
//     try {
//       const retailerId = localStorage.getItem("userId");

//       // 🔹 Fetch orders
//       const ordersRes = await getRetailerOrders(retailerId);

//       // 🔹 Fetch payments
//       const paymentsRes = await getRetailerPayments();

//       setOrders(ordersRes.data);
//       setPayments(paymentsRes.data);

//       // 🔹 Fetch logged-in retailer name
//       const userRes = await API.get(`/users/${retailerId}`);
//       setUserName(userRes.data.name);

//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load retailer data");
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   return (
//     <div className="container mt-4">
//       <h2>Retailer Dashboard 🏪</h2>
//       {userName && <h5>Welcome, {userName}!</h5>} {/* ✅ Show name */}

//       {/* 🛒 Orders */}
//       <div className="card p-3 shadow-sm mt-4">
//         <h4>Orders</h4>
//         <table className="table table-striped table-hover">
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Order ID</th>
//               <th>Total</th>
//               <th>Status</th>
//               <th>Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             {orders.map((o, idx) => (
//               <tr key={o.id}>
//                 <td>{idx + 1}</td>
//                 <td>{o.id}</td>
//                 <td>₹{o.totalAmount}</td>
//                 <td>{o.status}</td>
//                 <td>{new Date(o.createdAt).toLocaleString()}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* 📦 Products */}
//       <RetailerProducts />

//       {/* 💰 Payments */}
//       <div className="card p-3 shadow-sm mt-4">
//         <h4>Payments to Admin</h4>
//         <table className="table table-striped table-hover">
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Amount</th>
//               <th>Date</th>
//               <th>Transaction ID</th>
//             </tr>
//           </thead>
//           <tbody>
//             {payments.map((p, idx) => (
//               <tr key={p.id}>
//                 <td>{idx + 1}</td>
//                 <td>₹{p.amount}</td>
//                 <td>{new Date(p.paymentDate).toLocaleString()}</td>
//                 <td>{p.transactionId}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default RetailerDashboard;

import React, { useEffect, useState } from "react";
import { getRetailerOrders, getRetailerPayments } from "../api/retailerApi";
import RetailerProducts from "../components/retailer/RetailerProducts";
import { toast } from "react-toastify";
import API from "../api/axios";
import "../Style/RetailerDashboard.css";


const RetailerDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [payments, setPayments] = useState([]);
  const [userName, setUserName] = useState("");

  const fetchData = async () => {
    try {
      const retailerId = localStorage.getItem("userId");

      const ordersRes = await getRetailerOrders(); // already works with token
      const paymentsRes = await getRetailerPayments(); // already works with token
      const userRes = await API.get(`/users/${retailerId}`); // use userId from localStorage

      setOrders(ordersRes.data);
      setPayments(paymentsRes.data);
      setUserName(userRes.data.name);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load retailer data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mt-4">
      <div className="welcome-card text-center mb-4">
        <h2>Welcome, {userName} 👋</h2>
        <p className="text-muted">Here's your business overview</p>
      </div>

      {/* Products */}
      <div className="dashboard-section">
        <h4 className="section-title">Products 🏪</h4>
        <RetailerProducts />
      </div>

      {/* Orders */}
      <div className="dashboard-section">
        <h4 className="section-title">Orders 🛒</h4>
        <div className="table-responsive">
          <table className="table table-hover custom-table">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Order ID</th>
                <th>Consumer ID</th> {/* New */}
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o, idx) => (
                <tr key={o.id}>
                  <td>{idx + 1}</td>
                  <td>{o.id}</td>
                  <td>{o.consumerId}</td> {/* New */}
                  <td>₹{o.totalAmount}</td>
                  <td>{o.status}</td>
                  <td>{new Date(o.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payments */}
      <div className="dashboard-section">
        <h4 className="section-title">Payments 💰</h4>
        <div className="table-responsive">
          <table className="table table-hover custom-table">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p, idx) => (
                <tr key={p.id}>
                  <td>{idx + 1}</td>
                  <td>₹{p.amount}</td>
                  <td>{new Date(p.paymentDate).toLocaleString()}</td>
          
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RetailerDashboard;
