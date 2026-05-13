// import React, { useEffect, useState } from "react";
// import { getCart, removeFromCart, updateCart } from "../api/cartApi";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const consumerId = localStorage.getItem("userId");

//   const fetchCart = async () => {
//     try {
//       const res = await getCart(consumerId);
//       setCartItems(res.data);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load cart");
//     }
//   };

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   // ❌ Remove item
//   const handleRemove = async (id) => {
//     try {
//       await removeFromCart(id);
//       toast.success("Item removed");
//       fetchCart();
//     } catch (err) {
//       toast.error("Error removing item");
//     }
//   };

//   // ➕➖ Update quantity
//   const handleQuantity = async (id, quantity) => {
//     if (quantity < 1) return;

//     try {
//       await updateCart(id, quantity);
//       fetchCart();
//     } catch (err) {
//       toast.error("Error updating quantity");
//     }
//   };

//   // 💰 Total Price (basic)
//   const total = cartItems.reduce((sum, item) => {
//     return sum + item.quantity; // (we'll improve later with price)
//   }, 0);

//   return (
//     <div className="container mt-4">
//       <h2>Your Cart 🛒</h2>

//       {cartItems.length === 0 ? (
//         <p>Cart is empty</p>
//       ) : (
//         <div className="row">
//           {cartItems.map((item) => (
//             <div key={item.id} className="col-md-6 mb-3">
//               <div className="card p-3 shadow-sm">

//                 <h5>Product ID: {item.productId}</h5>

//                 <div className="d-flex align-items-center gap-2 mt-2">
//                   <button
//                     className="btn btn-sm btn-secondary"
//                     onClick={() =>
//                       handleQuantity(item.id, item.quantity - 1)
//                     }
//                   >
//                     -
//                   </button>

//                   <span>{item.quantity}</span>

//                   <button
//                     className="btn btn-sm btn-secondary"
//                     onClick={() =>
//                       handleQuantity(item.id, item.quantity + 1)
//                     }
//                   >
//                     +
//                   </button>
//                 </div>

//                 <button
//                   className="btn btn-danger mt-3"
//                   onClick={() => handleRemove(item.id)}
//                 >
//                   Remove
//                 </button>

//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* 💰 Total */}
//       <h4 className="mt-3">Total Items: {total}</h4>

//       {/* 🚀 Checkout button */}
//       {cartItems.length > 0 && (
//         <button className="btn btn-success mt-3">
//           Proceed to Checkout
//         </button>
//       )}
//     </div>
//   );
// };

// export default Cart;

// import React, { useEffect, useState } from "react";
// import { getCart, removeFromCart, updateCart } from "../api/cartApi";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import { getAllProducts } from "../api/productApi";

// const CartPage = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const navigate = useNavigate();

//   const consumerId = localStorage.getItem("userId");

//   // 🔄 Fetch cart
//   const fetchCart = async () => {
//     try {
//       const cartRes = await getCart(consumerId);
//       const productsRes = await getAllProducts();

//       const products = productsRes.data;

//       // 🔥 Merge cart + product data
//       const enrichedCart = cartRes.data.map((item) => {
//         const product = products.find((p) => p.id === item.productId);

//         return {
//           ...item,
//           name: product?.name,
//           price: product?.price,
//           imageUrl: product?.imageUrl,
//           brand: product?.brand,
//           size: product?.size,
//           stock: product?.quantity, // ✅ ADD THIS
//         };
//       });

//       setCartItems(enrichedCart);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load cart");
//     }
//   };

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   // ❌ Remove item
//   const handleRemove = async (id) => {
//     try {
//       await removeFromCart(id);
//       toast.success("Item removed");
//       fetchCart();
//     } catch (err) {
//       toast.error("Error removing item");
//     }
//   };

//   // ➕➖ Update quantity
//   const handleQuantity = async (id, quantity, stock) => {
//     if (quantity < 1) return;

//     if (quantity > stock) {
//       toast.error("Cannot exceed available stock");
//       return;
//     }

//     try {
//       await updateCart(id, quantity);
//       fetchCart();
//     } catch (err) {
//       toast.error("Error updating quantity");
//     }
//   };

//   // 💰 Total Items (temporary)
//   const totalItems = cartItems.reduce((sum, item) => {
//     return sum + item.quantity * item.price;
//   }, 0);

//   return (
//     <div className="container mt-4">
//       <h2 className="mb-4">Your Cart 🛒</h2>

//       {/* Empty Cart */}
//       {cartItems.length === 0 ? (
//         <div className="text-center">
//           <h5>Cart is empty</h5>
//           <button
//             className="btn btn-primary mt-3"
//             onClick={() => navigate("/home")}
//           >
//             Go Shopping
//           </button>
//         </div>
//       ) : (
//         <>
//           {/* Cart Items */}
//           <div className="row">
//             {cartItems.map((item) => (
//               <div key={item.id} className="col-md-6 col-lg-4 mb-3">
//                 <div className="card shadow-sm p-3 h-100">
//                   <img
//                     src={item.imageUrl || "https://via.placeholder.com/150"}
//                     className="img-fluid mb-2"
//                     style={{ height: "120px", objectFit: "cover" }}
//                   />

//                   <h5>{item.name}</h5>
//                   <p>{item.brand}</p>
//                   <p>Size: {item.size}</p>
//                   <p>₹ {item.price}</p>
//                   <p>Stock: {item.stock}</p>
                  

//                   {/* Quantity Controls */}
//                   <div className="d-flex align-items-center gap-2 mt-2">
//                     <button
//                       className="btn btn-sm btn-outline-secondary"
//                       onClick={() => handleQuantity(item.id, item.quantity - 1, item.stock)}
//                     >
//                       -
//                     </button>

//                     <span className="fw-bold">{item.quantity}</span>

//                     <button
//                       className="btn btn-sm btn-outline-secondary"
//                       onClick={() => handleQuantity(item.id, item.quantity + 1, item.stock)}
//                     >
//                       +
//                     </button>
//                   </div>

//                   {/* Remove */}
//                   <button
//                     className="btn btn-danger mt-3"
//                     onClick={() => handleRemove(item.id)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Summary */}
//           <div className="mt-4 d-flex justify-content-between align-items-center flex-wrap">
//             <h4>Total Items: {totalItems}</h4>

//             <button
//               className="btn btn-success"
//               onClick={() => navigate("/checkout")}
//             >
//               Proceed to Checkout
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default CartPage;


import React, { useEffect, useState } from "react";
import { getCart, removeFromCart, updateCart } from "../api/cartApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { getAllProducts } from "../api/productApi";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();
  const consumerId = localStorage.getItem("userId");

  // 🔄 Fetch cart
  const fetchCart = async () => {
    try {
      const cartRes = await getCart(consumerId);
      const productsRes = await getAllProducts();
      const products = productsRes.data;

      const enrichedCart = cartRes.data.map((item) => {
        const product = products.find((p) => p.id === item.productId);
        return {
          ...item,
          name: product?.name,
          price: product?.price,
          imageUrl: product?.imageUrl,
          brand: product?.brand,
          size: product?.size,
          stock: product?.quantity,
        };
      });

      setCartItems(enrichedCart);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load cart");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ❌ Remove item
  const handleRemove = async (id) => {
    try {
      await removeFromCart(id);
      toast.success("Item removed");
      fetchCart();
    } catch {
      toast.error("Error removing item");
    }
  };

  // ➕➖ Update quantity
  const handleQuantity = async (id, quantity, stock) => {
    if (quantity < 1) return;
    if (quantity > stock) {
      toast.error("Cannot exceed available stock");
      return;
    }
    try {
      await updateCart(id, quantity);
      fetchCart();
    } catch {
      toast.error("Error updating quantity");
    }
  };

  // 💰 Total Price
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Your Cart 🛒</h2>

      {/* Empty Cart */}
      {cartItems.length === 0 ? (
        <div className="text-center mt-5">
          <i className="bi bi-cart-x" style={{ fontSize: "4rem" }}></i>
          <h5 className="mt-3">Your cart is empty</h5>
          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/home")}
          >
            Go Shopping
          </button>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="row">
            {cartItems.map((item) => (
              <div key={item.id} className="col-sm-12 col-md-6 col-lg-4 mb-4">
                <div className="card shadow-sm h-100 cart-card p-3">
                  <img
                    src={item.imageUrl || "https://via.placeholder.com/150"}
                    alt={item.name}
                    className="img-fluid mb-3 cart-img"
                  />
                  <h5>{item.name}</h5>
                  <p className="text-muted">{item.brand}</p>
                  <p>Size: {item.size}</p>
                  <p>Price: ₹{item.price}</p>
                  <p>Stock: {item.stock}</p>

                  {/* Quantity Controls */}
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <button
                      className="btn btn-outline-secondary quantity-btn"
                      onClick={() =>
                        handleQuantity(item.id, item.quantity - 1, item.stock)
                      }
                    >
                      -
                    </button>
                    <span className="fw-bold">{item.quantity}</span>
                    <button
                      className="btn btn-outline-secondary quantity-btn"
                      onClick={() =>
                        handleQuantity(item.id, item.quantity + 1, item.stock)
                      }
                      disabled={item.quantity >= item.stock}
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    className="btn btn-outline-danger btn-remove mt-3 w-100"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-4 d-flex justify-content-between align-items-center flex-wrap summary-card p-3 shadow-sm rounded-3">
            <h4>Total: ₹{totalPrice}</h4>
            <button
              className="btn btn-outline-success btn-checkout"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;