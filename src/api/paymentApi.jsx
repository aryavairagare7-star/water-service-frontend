import API from "./axios";

// export const createPayment = (orderId, amount, retailerId) =>
//   API.post(`/payment/create/${orderId}/${amount}/${retailerId}`);

export const createPayment = (orderId, amount, retailerId) =>
  API.post(`/payment/order`, null, {
    params: {
      orderId,
      amount,
      retailerId,
    },
  });

  // Get total commission for retailer
// export const getRetailerCommission = (retailerId) =>
//   API.get(`/payment/retailer/${retailerId}`);

// Make payment to admin
// export const payToAdmin = (retailerId, amount) =>
//   API.post(`/payment/retailer/pay/${retailerId}`, { amount });

// Get total commission for retailer
export const getRetailerCommission = () => API.get("/retailer/commission");

// Make payment to admin

export const payToAdmin = () =>
  API.post("/retailer/payments");

// 🔹 Verify Razorpay payment
// export const verifyPayment = (data) =>
//   API.post("/payment/verify", null, {
//     params: data,
//   });

export const verifyPayment = (data) =>
  API.post("/payment/verify", data);