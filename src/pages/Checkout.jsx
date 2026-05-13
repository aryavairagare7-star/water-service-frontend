// import React, { useEffect, useState } from "react";
// import { getCart } from "../api/cartApi";
// import { createPayment } from "../api/paymentApi";
// import { placeOrder } from "../api/orderApi";
// import { toast } from "react-toastify";
// import { getAllProducts } from "../api/productApi";
// import "../Style/ProductList.css";
// import { verifyPayment } from "../api/paymentApi";

// const Checkout = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const [total, setTotal] = useState(0);
//   const userId = localStorage.getItem("userId");

//   const fetchCart = async () => {
//     try {
//       const cartRes = await getCart(userId);
//       const productsRes = await getAllProducts();
//       const products = productsRes.data;

//       const enrichedCart = cartRes.data.map((item) => {
//         const product = products.find((p) => p.id === item.productId);
//         return {
//           ...item,
//           name: product?.name,
//           price: product?.price,
//           brand: product?.brand,
//           size: product?.size,
//           stock: product?.quantity,
//         };
//       });

//       setCartItems(enrichedCart);

//       const totalAmount = enrichedCart.reduce(
//         (sum, item) => sum + item.quantity * (item.price || 0),
//         0,
//       );
//       setTotal(totalAmount);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load cart");
//     }
//   };

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   const handlePayment = async () => {
//     try {
//       for (let item of cartItems) {
//         if (item.quantity > item.stock) {
//           toast.error(`Not enough stock for ${item.name}`);
//           return;
//         }
//       }

//       const orderRes = await placeOrder(userId);
//       const orderData = orderRes.data;

//       const res = await createPayment(
//         orderData.id,
//         total,
//         orderData.retailerId,
//       );
//       const paymentOrder = res.data;

//       const options = {
//         key: "rzp_test_SNvYgvegjb30a2",
//         amount: paymentOrder.amount,
//         currency: "INR",
//         name: "Water App",
//         description: "Order Payment",
//         order_id: paymentOrder.id,

//         // 🔥 FIX STARTS HERE
//         handler: async function (response) {
//           try {
//             await verifyPayment({
//               razorpayOrderId: response.razorpay_order_id,
//               razorpayPaymentId: response.razorpay_payment_id,
//               razorpaySignature: response.razorpay_signature,
//             });

//             toast.success("Payment Verified Successfully ✅");
//           } catch (err) {
//             console.error(err);
//             toast.error("Payment verification failed ❌");
//           }
//         },
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();
//     } catch (err) {
//       console.error(err);
//       toast.error(err.response?.data?.message || "Payment failed");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <h2>Checkout 🧾</h2>

//       {cartItems.length === 0 ? (
//         <p>Your cart is empty</p>
//       ) : (
//         <>
//           <div className="table-responsive">
//             <table className="table table-bordered table-hover mt-3">
//               <thead className="table-light">
//                 <tr>
//                   <th>#</th>
//                   <th>Name</th>
//                   <th>Price</th>
//                   <th>Qty</th>
//                   <th>Stock</th>
//                   <th>Brand</th>
//                   <th>Size</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {cartItems.map((item, idx) => (
//                   <tr key={item.id}>
//                     <td>{idx + 1}</td>
//                     <td>{item.name}</td>
//                     <td>₹{item.price}</td>
//                     <td>{item.quantity}</td>
//                     <td>
//                       <span
//                         className={`stock-badge ${item.stock < 5 ? "low-stock" : "in-stock"}`}
//                       >
//                         {item.stock}
//                       </span>
//                     </td>
//                     <td>{item.brand}</td>
//                     <td>{item.size}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           <h4 className="mt-3">Total: ₹{total}</h4>
//           <button
//             className="btn btn-outline-success btn-lg mt-3"
//             onClick={handlePayment}
//           >
//             Pay Now 💳
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default Checkout;

import React, { useEffect, useState } from "react";
import { getCart } from "../api/cartApi";
import { createPayment, verifyPayment } from "../api/paymentApi";
import { placeOrder } from "../api/orderApi";
import { toast } from "react-toastify";
import { getAllProducts } from "../api/productApi";
import "../Style/ProductList.css";

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const userId = localStorage.getItem("userId");

  // 🔹 Fetch cart
  const fetchCart = async () => {
    try {
      const cartRes = await getCart(userId);
      const productsRes = await getAllProducts();
      const products = productsRes.data;

      const enrichedCart = cartRes.data.map((item) => {
        const product = products.find((p) => p.id === item.productId);
        return {
          ...item,
          name: product?.name,
          price: product?.price,
          brand: product?.brand,
          size: product?.size,
          stock: product?.quantity,
        };
      });

      setCartItems(enrichedCart);

      const totalAmount = enrichedCart.reduce(
        (sum, item) => sum + item.quantity * (item.price || 0),
        0,
      );

      setTotal(totalAmount);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load cart");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  //🔹 Handle payment
  // const handlePay = async () => {
  //   try {
  //     // ✅ Stock validation
  //     for (let item of cartItems) {
  //       if (item.quantity > item.stock) {
  //         toast.error(`Not enough stock for ${item.name}`);
  //         return;
  //       }
  //     }

  //     // ✅ Create order
  //     const orderRes = await placeOrder(userId);
  //     const orderData = orderRes.data;

  //     // ✅ Create Razorpay order
  //     const res = await createPayment(
  //       orderData.id,
  //       total,
  //       orderData.retailerId,
  //     );

  //     const paymentOrder = res.data;

  //     const options = {
  //       key: "rzp_test_SWEQxhssTgasYA",
  //       amount: paymentOrder.amount,
  //       currency: "INR",
  //       name: "Water App",
  //       description: "Order Payment",
  //       order_id: paymentOrder.id,

  //       // 🔥 SUCCESS HANDLER
  //       handler: async function (response) {
  //         console.log("razorpay_order_id:", response.razorpay_order_id);
  //         console.log("razorpay_payment_id:", response.razorpay_payment_id);
  //         console.log("razorpay_signature:", response.razorpay_signature);

  //         try {
  //           await verifyPayment({
  //             razorpayOrderId: response.razorpay_order_id,
  //             razorpayPaymentId: response.razorpay_payment_id,
  //             razorpaySignature: response.razorpay_signature,
  //           });

  //           console.log(
  //             response.razorpay_order_id,
  //             response.razorpay_payment_id,
  //             response.razorpay_signature,
  //           );

  //           toast.success("Payment Verified Successfully ✅");

  //           // 🔄 Refresh cart after payment
  //           fetchCart();
  //         } catch (err) {
  //           console.error(err);
  //           toast.error("Payment verification failed ❌");
  //         }
  //       },

  //       // ❌ Payment failed
  //       modal: {
  //         ondismiss: function () {
  //           toast.info("Payment cancelled");
  //         },
  //       },

  //       prefill: {
  //         name: "Customer",
  //         email: "customer@example.com",
  //       },

  //       theme: {
  //         color: "#0d6efd",
  //       },
  //     };

  //     const rzp = new window.Razorpay(options);
  //     rzp.open();
  //   } catch (err) {
  //     console.error(err);
  //     toast.error(err.response?.data?.message || "Payment failed");
  //   }
  // };

   // 🔹 Handle payment
  const handlePayment = async () => {
    try {
      // ✅ Stock validation
      for (let item of cartItems) {
        if (item.quantity > item.stock) {
          toast.error(`Not enough stock for ${item.name}`);
          return;
        }
      }

      // ✅ Create order
      const orderRes = await placeOrder(userId);
      const orderData = orderRes.data;

      console.log("Before API call");
      // ✅ Create Razorpay order
      const res = await createPayment(
        orderData.id,
        total,
        orderData.retailerId
      );
      console.log("After API call", res.data);
      const paymentOrder = res.data;

      const options = {
        key: "rzp_test_SWEQxhssTgasYA",
        amount: paymentOrder.amount,
        currency: "INR",
        name: "Water App",
        description: "Order Payment",
        order_id: paymentOrder.id,

        // 🔥 SUCCESS HANDLER
        handler: async function (response) {
          try {
            await verifyPayment({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            toast.success("Payment Verified Successfully ✅");

            // 🔄 Refresh cart after payment
            fetchCart();

          } catch (err) {
            console.error(err);
            toast.error("Payment verification failed ❌");
          }
        },

        // ❌ Payment failed
        modal: {
          ondismiss: function () {
            toast.info("Payment cancelled");
          },
        },

        prefill: {
          name: "Customer",
          email: "customer@example.com",
        },

        theme: {
          color: "#0d6efd",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Payment failed");
    }
  };


  

  return (
    <div className="container mt-4">
      <h2>Checkout 🧾</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered table-hover mt-3">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Stock</th>
                  <th>Brand</th>
                  <th>Size</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map((item, idx) => (
                  <tr key={item.id}>
                    <td>{idx + 1}</td>
                    <td>{item.name}</td>
                    <td>₹{item.price}</td>
                    <td>{item.quantity}</td>
                    <td>
                      <span
                        className={`stock-badge ${
                          item.stock < 5 ? "low-stock" : "in-stock"
                        }`}
                      >
                        {item.stock}
                      </span>
                    </td>
                    <td>{item.brand}</td>
                    <td>{item.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h4 className="mt-3">Total: ₹{total}</h4>

          <button
            className="btn btn-outline-success btn-lg mt-3"
            onClick={handlePayment}
          >
            Pay Now 💳
          </button>
        </>
      )}
    </div>
  );
};

export default Checkout;
