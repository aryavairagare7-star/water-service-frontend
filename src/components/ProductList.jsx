// import React, { useEffect, useState } from "react";
// import API from "../api/axios";
// import { addToCart } from "../api/cartApi";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom"; // ✅ for navigation
// import "../Style/ProductList.css";

// const ProductList = () => {
//   const [productsByRetailer, setProductsByRetailer] = useState({});
//   const navigate = useNavigate(); // ✅ hook for navigating

//   // 🔹 Fetch products grouped by retailer
//   const fetchProducts = async () => {
//     try {
//       const res = await API.get("/products/by-retailer"); // new backend endpoint
//       setProductsByRetailer(res.data); // data: { retailerId: [products] }
//     } catch (err) {
//       toast.error("Failed to load products");
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // 🔹 Add to Cart
//   const handleAddToCart = async (product) => {
//     try {
//       const consumerId = localStorage.getItem("userId");
//       await addToCart({
//         consumerId: consumerId,
//         productId: product.id,
//         quantity: 1,
//       });
//       toast.success("Added to cart 🛒");
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to add to cart");
//     }
//   };

//   // 🔹 Navigate to Product Details
//   const handleViewDetails = (productId) => {
//     navigate(`/product/${productId}`);
//   };

//   return (
//     <div className="container mt-4">
//       <h2>Products 💧</h2>

//       {Object.entries(productsByRetailer).map(([retailerId, products]) => (
//         <div key={retailerId} className="mb-5">
//           <h4 className="mb-3">Retailer {retailerId}</h4> {/* optionally replace with retailer name */}
//           <div className="row">
//             {products.map((p) => (
//               <div key={p.id} className="col-md-3 mb-4">
//                 <div className="card h-100 shadow-sm">
//                   {/* 🖼️ Image */}
//                   <img
//                     src={p.imageUrl || "https://via.placeholder.com/150"}
//                     alt={p.name}
//                     className="card-img-top"
//                     style={{ height: "150px", objectFit: "cover" }}
//                   />

//                   <div className="card-body">
//                     <h5>{p.name}</h5>
//                     <p className="mb-1"><b>Brand:</b> {p.brand}</p>
//                     <p className="mb-1"><b>Size:</b> {p.size}</p>
//                     <h6 className="text-success">₹{p.price}</h6>

//                     <div className="d-grid gap-2 mt-2">
//                       {/* ✅ View Details Button */}
//                       <button
//                         className="btn btn-outline-success"
//                         onClick={() => handleViewDetails(p.id)}
//                       >
//                         View Details
//                       </button>

//                       {/* 🛒 Add to Cart */}
//                       <button
//                         className="btn btn-outline-primary"
//                         onClick={() => handleAddToCart(p)}
//                       >
//                         Add to Cart 🛒
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default ProductList;


import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { addToCart } from "../api/cartApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "../Style/ProductList.css";

const ProductList = () => {
  const [productsByRetailer, setProductsByRetailer] = useState({});
  const [allProducts, setAllProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const navigate = useNavigate();

  // 🔹 Fetch products
  const fetchProducts = async () => {
    try {
      const res = await API.get("/products/by-retailer");
      setProductsByRetailer(res.data);

      const flat = Object.values(res.data).flat();
      setAllProducts(flat);
    } catch {
      toast.error("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🔹 Add to Cart
  const handleAddToCart = async (product) => {
    try {
      const consumerId = localStorage.getItem("userId");

      await addToCart({
        consumerId,
        productId: product.id,
        quantity: 1,
      });

      toast.success("Added to cart 🛒");
    } catch {
      toast.error("Failed to add to cart");
    }
  };

  const handleViewDetails = (id) => {
    navigate(`/product/${id}`);
  };

  // 🔥 FIX: Convert size to ML (handles L + ML correctly)
  const getSizeValue = (size) => {
    if (!size) return 0;

    const value = parseFloat(size);
    const lower = size.toLowerCase();

    if (lower.includes("ml")) {
      return value; // already ml
    } else if (lower.includes("l")) {
      return value * 1000; // convert liters → ml
    }

    return value;
  };

  // 🔹 Apply search + filter
  let filteredProducts = [...allProducts];

  // 🔍 Search
  if (search) {
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase())
    );
  }

  // 🔽 Filter
  if (filter === "priceLow") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (filter === "priceHigh") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (filter === "sizeLow") {
    filteredProducts.sort(
      (a, b) => getSizeValue(a.size) - getSizeValue(b.size)
    );
  } else if (filter === "sizeHigh") {
    filteredProducts.sort(
      (a, b) => getSizeValue(b.size) - getSizeValue(a.size)
    );
  } else if (filter === "stockLow") {
    filteredProducts.sort((a, b) => a.quantity - b.quantity);
  } else if (filter === "stockHigh") {
    filteredProducts.sort((a, b) => b.quantity - a.quantity);
  }

  // 🔥 Layout switch
  const isFiltering = search || filter;

  return (
    <div className="container mt-4">
      <h2>Products 💧</h2>

      {/* 🔍 Controls */}
      <div className="row mb-4">
        {/* Search */}
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Search product or brand..."
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Filter Dropdown */}
        <div className="col-md-2">
          <select
            className="form-control"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">Filter</option>

            <option value="priceLow">Price Low → High</option>
            <option value="priceHigh">Price High → Low</option>

            <option value="sizeLow">Size Low → High</option>
            <option value="sizeHigh">Size High → Low</option>

            <option value="stockLow">Stock Low → High</option>
            <option value="stockHigh">Stock High → Low</option>
          </select>
        </div>
      </div>

      {/* 🔥 FILTERED VIEW */}
      {isFiltering ? (
        <div className="row">
          {filteredProducts.map((p) => (
            <div key={p.id} className="col-md-3 mb-4">
              <ProductCard
                p={p}
                handleAddToCart={handleAddToCart}
                handleViewDetails={handleViewDetails}
              />
            </div>
          ))}
        </div>
      ) : (
        // 🔥 GROUPED VIEW
        Object.entries(productsByRetailer).map(([retailerId, products]) => (
          <div key={retailerId} className="mb-5">
            <h4 className="mb-3">Retailer {retailerId}</h4>

            <div className="row">
              {products.map((p) => (
                <div key={p.id} className="col-md-3 mb-4">
                  <ProductCard
                    p={p}
                    handleAddToCart={handleAddToCart}
                    handleViewDetails={handleViewDetails}
                  />
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

// 🔹 Product Card
const ProductCard = ({ p, handleAddToCart, handleViewDetails }) => (
  <div className="card h-100 shadow-sm">
    <img
      src={p.imageUrl || "https://via.placeholder.com/150"}
      alt={p.name}
      className="card-img-top"
      style={{ height: "150px", objectFit: "cover" }}
    />

    <div className="card-body">
      <h5>{p.name}</h5>
      <p><b>Brand:</b> {p.brand}</p>
      <p><b>Size:</b> {p.size}</p>
      <h6 className="text-success">₹{p.price}</h6>

      <div className="d-grid gap-2 mt-2">
        <button
          className="btn btn-outline-success"
          onClick={() => handleViewDetails(p.id)}
        >
          View Details
        </button>

        <button
          className="btn btn-outline-primary"
          onClick={() => handleAddToCart(p)}
        >
          Add to Cart 🛒
        </button>
      </div>
    </div>
  </div>
);

export default ProductList;