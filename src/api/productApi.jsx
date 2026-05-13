import API from "./axios";

// get all products
export const getAllProducts = () => API.get("/products");

// get products by retailer
export const getProductsByRetailer = (retailerId) =>
  API.get(`/products/retailer/${retailerId}`);

// Add product
export const addProduct = (data) => API.post("/products", data);

// Update product
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);

// Delete product
export const deleteProduct = (id) => API.delete(`/products/${id}`);