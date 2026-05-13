import API from "./axios";

// ➕ Add to cart
export const addToCart = (cartData) => API.post("/cart", cartData);

// 📄 Get cart items
export const getCart = (consumerId) =>
  API.get(`/cart/${consumerId}`);

// ❌ Remove item
export const removeFromCart = (id) =>
  API.delete(`/cart/${id}`);

// ✏️ Update quantity
export const updateCart = (id, quantity) =>
  API.put(`/cart/${id}?quantity=${quantity}`);