// import React, { useEffect, useState } from "react";
// import { getRetailerCommission, payToAdmin } from "../api/paymentApi";
// import { toast } from "react-toastify";
// import "../Style/RetailerPayment.css"; // ✅ Import custom CSS

// const RetailerPayments = () => {
//   const retailerId = localStorage.getItem("userId");
//   const [commission, setCommission] = useState(0);
//   const [loading, setLoading] = useState(false);

//   const fetchCommission = async () => {
//   try {
//     const res = await getRetailerCommission();
//     setCommission(res.data.commission); // use "commission", not "totalCommission"
//   } catch {
//     toast.error("Failed to fetch commission");
//   }
// };

// const handlePay = async () => {
//   if (commission === 0) return;
//   setLoading(true);
//   try {
//     const res = await payToAdmin(commission); // pass only the amount
//     const paymentData = res.data;

//     const options = {
//       key: "rzp_test_SNvYgvegjb30a2",
//       amount: paymentData.amount,
//       currency: paymentData.currency,
//       name: "Water App",
//       description: "Commission Payment",
//       order_id: paymentData.id,
//       handler: async function (response) {
//         toast.success("Payment Successful!");
//         await fetchCommission(); // refresh commission after payment
//       },
//       prefill: {
//         name: "Retailer",
//         email: "retailer@example.com",
//       },
//       theme: { color: "#0d6efd" },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   } catch {
//     toast.error("Payment failed");
//   } finally {
//     setLoading(false);
//   }
// };

// handler: async function (response) {
//   try {
//     await verifyPayment({
//       razorpayOrderId: response.razorpay_order_id,
//       razorpayPaymentId: response.razorpay_payment_id,
//       razorpaySignature: response.razorpay_signature,
//     });

//     toast.success("Payment Verified Successfully!");
//     await fetchCommission();
//   } catch (error) {
//     toast.error("Payment verification failed");
//   }
// }

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center mb-4">Pay Admin 💰</h2>

//       <div className="card shadow-sm p-4 payment-card mx-auto">
//         <h5 className="mb-3">Total Commission Owed:</h5>
//         <h3 className="text-success fw-bold">₹ {commission}</h3>

//         <button
//           className="btn btn-outline-success btn-pay mt-4 w-100"
//           disabled={commission === 0 || loading}
//           onClick={handlePay}
//         >
//           {loading ? "Processing..." : "Pay to Admin"}
//         </button>

//         {commission === 0 && (
//           <p className="text-muted mt-2 text-center">
//             No commission to pay at the moment
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RetailerPayments;

import React, { useEffect, useState } from "react";
import {
  getRetailerCommission,
  payToAdmin,
  verifyPayment,
} from "../api/paymentApi";
import { toast } from "react-toastify";
import "../Style/RetailerPayment.css";

const RetailerPayments = () => {
  const [commission, setCommission] = useState(0);
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch commission
  const fetchCommission = async () => {
    try {
      const res = await getRetailerCommission();
      setCommission(res.data.remainingCommission);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch commission");
    }
  };

  useEffect(() => {
    fetchCommission();
  }, []);

  // 🔹 Handle payment
  // const handlePay = async () => {
  //   if (commission === 0) return;

  //   setLoading(true);

  //   try {
  //     // Step 1: Create Razorpay order from backend
  //     const res = await payToAdmin();
  //     const order = res.data;

  //     const options = {
  //       key: "rzp_test_SNvYgvegjb30a2",
  //       amount: order.amount,
  //       currency: order.currency,
  //       name: "Water App",
  //       description: "Commission Payment",
  //       order_id: order.id,

  //       // 🔥 MOST IMPORTANT PART (verification)
  //       handler: async function (response) {
  //         try {
  //           await verifyPayment({
  //             razorpayOrderId: response.razorpay_order_id,
  //             razorpayPaymentId: response.razorpay_payment_id,
  //             razorpaySignature: response.razorpay_signature,
  //           });

  //           toast.success("Payment Verified Successfully ✅");
  //           fetchCommission(); // refresh after payment
  //         } catch (error) {
  //           console.error(error);
  //           toast.error("Payment verification failed ❌");
  //         }
  //       },

  //       prefill: {
  //         name: "Retailer",
  //         email: "retailer@example.com",
  //       },

  //       theme: {
  //         color: "#0d6efd",
  //       },
  //     };

  //     const rzp = new window.Razorpay(options);
  //     rzp.open();

  //   } catch (err) {
  //     console.error(err);
  //     toast.error("Payment failed ❌");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handlePay = async () => {
    if (commission === 0) return; // No commission to pay

    setLoading(true);
    try {
      console.log("Creating commission payment order...");
      // Step 1: Call backend to create Razorpay order
      const res = await payToAdmin();
      const order = res.data; // { id, amount, currency } from backend

      console.log("Razorpay order:", order);

      // Step 2: Configure Razorpay options
      const options = {
        key: "rzp_test_SWEQxhssTgasYA", // Razorpay Test Key
        amount: order.amount, // Amount in paise
        currency: order.currency,
        name: "Water App",
        description: "Commission Payment",
        order_id: order.id, // Razorpay order ID

        handler: async function (response) {
          try {
            // Step 3: Verify payment with backend
            await verifyPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            toast.success("Payment Verified Successfully ✅");
            fetchCommission(); // Refresh commission after successful payment
          } catch (err) {
            console.error("Verification failed:", err);
            toast.error("Payment verification failed ❌");
          }
        },

        prefill: {
          name: "Retailer",
          email: "retailer@example.com", // Can dynamically use logged-in retailer email
        },

        theme: { color: "#0d6efd" },
      };

      // Step 4: Open Razorpay pop-up
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(
        "Payment creation failed:",
        err.response?.status,
        err.response?.data,
      );
      toast.error("Payment failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Pay Admin 💰</h2>

      <div className="card shadow-sm p-4 payment-card mx-auto">
        <h5 className="mb-3">Total Commission Owed:</h5>

        <h3 className="text-success fw-bold">
          ₹ {(commission || 0).toFixed(2)}
        </h3>

        <button
          className="btn btn-outline-success btn-pay mt-4 w-100"
          disabled={commission === 0 || loading}
          onClick={handlePay}
        >
          {loading ? "Processing..." : "Pay to Admin"}
        </button>

        {commission === 0 && (
          <p className="text-muted mt-2 text-center">
            No commission to pay at the moment
          </p>
        )}
      </div>
    </div>
  );
};

export default RetailerPayments;
