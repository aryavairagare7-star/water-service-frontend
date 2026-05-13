import React, { useEffect, useState } from "react";
import { getAllOrders } from "../../api/adminApi";
import { toast } from "react-toastify";

const OrdersTable = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await getAllOrders();
      setOrders(res.data);
    } catch (err) {
      toast.error("Failed to load orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="card p-3 shadow-sm mt-4">
      <h4>Consumer Orders 🛒</h4>
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>Order ID</th>
            <th>Consumer</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o, idx) => (
            <tr key={o.id}>   
              <td>{o.id}</td>
              <td>{o.consumerName || o.consumerEmail}</td>
              <td>₹{o.totalAmount}</td>
              <td>{o.status}</td>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersTable;
