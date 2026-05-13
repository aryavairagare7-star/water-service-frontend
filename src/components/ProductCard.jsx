// function ProductCard({ product }) {
//   return (
//     <div className="card h-100 shadow-sm">

//       <img
//         src={product.imageUrl || "https://via.placeholder.com/150"}
//         className="card-img-top img-fluid"
//         alt={product.name}
//         style={{ height: "180px", objectFit: "cover" }}
//       />

//       <div className="card-body d-flex flex-column">

//         <h5>{product.name}</h5>
//         <p className="text-muted">{product.brand}</p>

//         <p>Size: {product.size}</p>
//         <p>₹ {product.price}</p>

//         <button className="btn btn-primary mt-auto w-100">
//           Add to Cart
//         </button>

//       </div>
//     </div>
//   );
// }

// export default ProductCard;

// import { addToCart } from "../api/cartApi";
// import { toast } from "react-toastify";

// function ProductCard({ product }) {

//   const handleAddToCart = async () => {
//     try {
//       const userId = localStorage.getItem("userId");

//       const cartData = {
//         consumerId: userId,
//         productId: product.id,
//         quantity: 1
//       };

//       await addToCart(cartData);

//       toast.success("Added to cart!");

//     } catch (err) {
//       toast.error("Failed to add to cart");
//     }
//   };

//   return (
//     <div className="card h-100 shadow-sm">

//       <img
//         src={product.imageUrl || "https://via.placeholder.com/150"}
//         className="card-img-top img-fluid"
//         alt={product.name}
//         style={{ height: "180px", objectFit: "cover" }}
//       />

//       <div className="card-body d-flex flex-column">

//         <h5>{product.name}</h5>
//         <p className="text-muted">{product.brand}</p>

//         <p>Size: {product.size}</p>
//         <p>₹ {product.price}</p>

//         <button
//           className="btn btn-primary mt-auto w-100"
//           onClick={handleAddToCart}
//         >
//           Add to Cart
//         </button>

//       </div>
//     </div>
//   );
// }

// export default ProductCard;


import { addToCart } from "../api/cartApi";
import { toast } from "react-toastify";

function ProductCard({ product }) {

  const handleAddToCart = async () => {
    try {
      const userId = localStorage.getItem("userId");

      // 🚨 IMPORTANT: Check if user is logged in
      if (!userId) {
        toast.error("Please login first");
        return;
      }

      const cartData = {
        consumerId: Number(userId), // ✅ FIXED HERE
        productId: product.id,
        quantity: 1
      };

      await addToCart(cartData);

      toast.success("Added to cart!");

    } catch (err) {
      console.error(err); // ✅ helpful for debugging
      toast.error("Failed to add to cart");
    }
  };

  return (
    <div className="card h-100 shadow-sm">

      <img
        src={product.imageUrl || "https://via.placeholder.com/150"}
        className="card-img-top img-fluid"
        alt={product.name}
        style={{ height: "180px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">

        <h5>{product.name}</h5>
        <p className="text-muted">{product.brand}</p>

        <p>Size: {product.size}</p>
        <p>₹ {product.price}</p>

        <button
          className="btn btn-primary mt-auto w-100"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;