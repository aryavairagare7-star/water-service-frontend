import React, { useState, useEffect } from "react";
import { getRetailerOrders } from "../../api/retailerApi";
import { toast } from "react-toastify";

const OrdersTable = () => {
  const [orders, setOrders] = useState([]);
  const retailerId = localStorage.getItem("userId");

  const fetchOrders = async () => {
    try {
      const res = await getRetailerOrders(retailerId);
      setOrders(res.data);

      // const retailerId = localStorage.getItem("userId"); // get logged-in retailer
      // const res = await API.get(`/orders/retailer/${retailerId}`); // pass ID to backend
      // setOrders(res.data);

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
            <th>#</th>
            <th>Order ID</th>
            <th>Consumer</th>
            <th>Products</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o, idx) => (
            <tr key={o.id}>
              <td>{idx + 1}</td>
              <td>{o.id}</td>
              <td>{o.consumerName || o.consumerEmail}</td>
              <td>
                {o.items.map(item => (
                  <div key={item.productId}>
                    {item.productName} x {item.quantity}
                  </div>
                ))}
              </td>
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