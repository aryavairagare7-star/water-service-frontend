import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { toast } from "react-toastify";
import OrderHistory from "./OrderHistory"; // ✅ reuse

const ProfilePage = () => {
  const userId = localStorage.getItem("userId");

  const [user, setUser] = useState({});

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
  });

  // 🔄 Fetch user
  const fetchUser = async () => {
    try {
      const res = await API.get(`/users/${userId}`);
      setUser(res.data);
    } catch (err) {
      toast.error("Failed to load profile");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // ✏️ Update profile
  const handleUpdate = async () => {
    if (!user.name.trim() || !user.email.trim()) {
      toast.error("Name and Email cannot be empty");
      return;
    }
    try {
      await API.put(`/users/${userId}`, user);
      localStorage.setItem("userName", user.name); // ✅ UPDATE LOCAL STORAGE HERE
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err.response?.data || "Update failed");
    }
  };

  

  // ❌ Delete account
  const handleDelete = async () => {
    try {
      await API.delete(`/users/${userId}`);

      localStorage.clear();
      window.location.href = "/account-deleted"; // ✅ redirect here
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  // 🔒 password change
  const handlePasswordChange = async () => {
    if (!passwordData.oldPassword || !passwordData.newPassword) {
      toast.error("Please fill both password fields");
      return;
    }

    try {
      await API.put(`/users/${userId}/change-password`, passwordData);
      toast.success("Password updated!");

      setPasswordData({ oldPassword: "", newPassword: "" });
    } catch (err) {
      toast.error(err.response?.data || "Failed to update password");
    }
  };

  return (
    <div className="container mt-4">
      <h2>My Profile 👤</h2>

      {/* USER INFO */}
      <div className="card p-3 mb-4">
        <h5>Profile Details</h5>

        <input
          className="form-control mb-2"
          value={user.name || ""}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />

        <input
          className="form-control mb-2"
          value={user.email || ""}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Old Password"
          className="form-control mb-2"
          value={passwordData.oldPassword}
          onChange={(e) =>
            setPasswordData({ ...passwordData, oldPassword: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="New Password"
          className="form-control mb-2"
          value={passwordData.newPassword}
          onChange={(e) =>
            setPasswordData({ ...passwordData, newPassword: e.target.value })
          }
        />

        <div className="d-flex gap-2">
          <button className="btn btn-warning" onClick={handlePasswordChange}>
            Change Password
          </button>

          <button className="btn btn-primary" onClick={handleUpdate}>
            Update
          </button>

          <button className="btn btn-danger" onClick={handleDelete}>
            Delete Account
          </button>
        </div>
      </div>

      {/* ✅ REUSE ORDER HISTORY */}
      <OrderHistory />
    </div>
  );
};

export default ProfilePage;
