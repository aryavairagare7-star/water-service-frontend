import API from "./axios";

export const placeOrder = (consumerId) =>
  API.post(`/orders/place/${consumerId}`);

export const getMyOrders = (userId) =>
  API.get(`/orders/consumer/${userId}`);