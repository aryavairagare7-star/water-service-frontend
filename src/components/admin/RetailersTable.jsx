import React, { useState, useEffect } from "react";
import {
  getRetailers,
  addRetailer,
  deleteRetailer,
  verifyRetailer,
} from "../../api/adminApi";
import { toast } from "react-toastify";
import API from "../../api/axios";

const RetailersTable = () => {
  const [retailers, setRetailers] = useState([]);
  const [newRetailer, setNewRetailer] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Fetch all retailers
  const fetchRetailers = async () => {
    try {
      const res = await getRetailers();
      setRetailers(res.data);
    } catch (err) {
      toast.error("Failed to load retailers");
    }
  };

  useEffect(() => {
    fetchRetailers();
  }, []);

  // Add retailer
  const handleAdd = async () => {
    if (!newRetailer.name || !newRetailer.email || !newRetailer.password) {
      toast.error("Fill all fields");
      return;
    }

    try {
      await addRetailer(newRetailer);
      toast.success("Retailer added!");
      setNewRetailer({ name: "", email: "", password: "" });
      fetchRetailers();
    } catch (err) {
      toast.error("Failed to add retailer");
    }
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await deleteRetailer(id);
      toast.success("Retailer deleted!");
      fetchRetailers();
    } catch (err) {
      toast.error("Failed to delete retailer");
    }
  };

  // Verify
  const handleVerify = async (id) => {
    try {
      await verifyRetailer(id);
      toast.success("Retailer verified!");
      fetchRetailers();
    } catch (err) {
      toast.error("Failed to verify retailer");
    }
  };

  // Reject (FIXED URL)
  const handleReject = async (id) => {
    try {
      await API.put(`/admin/retailers/${id}/reject`);
      toast.success("Retailer rejected!");
      fetchRetailers();
    } catch (err) {
      console.error(err);
      toast.error("Failed to reject retailer");
    }
  };

  return (
    <div className="card p-3 shadow-sm mt-4">
      <h4>Retailers 🏪</h4>

      {/* Add Form */}
      <div className="d-flex gap-2 mb-3">
        <input
          placeholder="Name"
          className="form-control"
          value={newRetailer.name}
          onChange={(e) =>
            setNewRetailer({ ...newRetailer, name: e.target.value })
          }
        />
        <input
          placeholder="Email"
          className="form-control"
          value={newRetailer.email}
          onChange={(e) =>
            setNewRetailer({ ...newRetailer, email: e.target.value })
          }
        />
        <input
          placeholder="Password"
          className="form-control"
          value={newRetailer.password}
          onChange={(e) =>
            setNewRetailer({ ...newRetailer, password: e.target.value })
          }
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add
        </button>
      </div>

      {/* Table */}
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {retailers.map((r, idx) => (
            <tr key={r.id}>
              <td>{idx + 1}</td>
              <td>{r.name}</td>
              <td>{r.email}</td>

              <td>
                {r.status === "PENDING" && "🟡 Pending"}
                {r.status === "APPROVED" && "✅ Approved"}
                {r.status === "REJECTED" && "❌ Rejected"}
              </td>

              <td className="d-flex gap-2">
                {r.status === "PENDING" && (
                  <>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleVerify(r.id)}
                    >
                      Verify
                    </button>

                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => handleReject(r.id)}
                    >
                      Reject
                    </button>
                  </>
                )}

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(r.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RetailersTable;