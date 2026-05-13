import React, { useEffect, useState } from "react";
import { getRetailerPayments } from "../../api/adminApi";
import { toast } from "react-toastify";

const PaymentsTable = () => {
  const [payments, setPayments] = useState([]);

  const fetchPayments = async () => {
    try {
      const res = await getRetailerPayments();
      setPayments(res.data);
    } catch (err) {
      toast.error("Failed to load payments");
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div className="card p-3 shadow-sm mt-4">
      <h4>Retailer Payments 💰</h4>
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Retailer</th>
            <th>Amount Paid</th>
            <th>Payment Date</th>
            {/* <th>Transaction ID</th> */}
          </tr>
        </thead>
        <tbody>
          {payments.map((p, idx) => (
            <tr key={p.id}>
              <td>{idx + 1}</td>
              <td>{p.retailerName || p.retailerEmail}</td>
              <td>₹{p.amount}</td>
              <td>{new Date(p.paymentDate).toLocaleString()}</td>
              {/* <td>{p.transactionId}</td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentsTable;
