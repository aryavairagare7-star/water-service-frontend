import API from "./axios";

// ====================== RETAILER ORDERS ======================
// Get all orders for the current logged-in retailer

export const getRetailerOrders = () => API.get("/retailer/orders");

// ====================== RETAILER PRODUCTS ======================
// Get all products for the current logged-in retailer
export const getRetailerProducts = () => API.get("/retailer/products");

// ➕ Add new product
export const addProduct = (productData) => API.post("/retailer/products", productData);

// ✏️ Update product by product ID
export const updateProduct = (id, productData) => API.put(`/retailer/products/${id}`, productData);

// ❌ Delete product by product ID
export const deleteProduct = (id) => API.delete(`/retailer/products/${id}`);

// ====================== RETAILER PAYMENTS ======================
export const getRetailerPayments = () => API.get("/retailer/payments");


// 💰 Make payment to admin
export const payAdmin = (paymentData) => API.post("/retailer/payments", paymentData);