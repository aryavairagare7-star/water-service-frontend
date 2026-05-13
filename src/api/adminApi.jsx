import API from "./axios";

// Retailers
export const getRetailers = () => API.get("/admin/retailers");
export const addRetailer = (data) => API.post("/admin/retailers", data);
export const deleteRetailer = (id) => API.delete(`/admin/retailers/${id}`);

// Orders
export const getAllOrders = () => API.get("/admin/orders");

// Payments
export const getRetailerPayments = () => API.get("/admin/retailer-payments");

// Stats
export const getAdminStats = () => API.get("/admin/stats");

// ✅ Verify retailer
export const verifyRetailer = (id) => API.put(`/admin/retailers/${id}/verify`);