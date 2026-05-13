// import React, { useEffect, useState } from "react";
// import { addProduct, deleteProduct } from "../../api/retailerApi";
// import EditProduct from "./EditProduct"; // Edit modal/component
// import { toast } from "react-toastify";
// import API from "../../api/axios";

// const RetailerProducts = () => {
//   const [products, setProducts] = useState([]);
//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     price: "",
//     quantity: "",
//     brand: "",
//     size: "",
//     imageUrl: "",
//   });
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   // 🔹 Fetch products for this retailer only
//   const fetchProducts = async () => {
//     try {
//       const retailerId = localStorage.getItem("userId");
//       const res = await API.get(`/retailer/products?retailerId=${retailerId}`);
//       setProducts(res.data);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load products");
//     }
//   };

// //   const fetchProducts = async () => {
// //   try {
// //     const res = await API.get("/products/retailer/products");
// //     setProducts(res.data);
// //   } catch (err) {
// //     toast.error("Failed to load products");
// //   }
// // };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   //➕ Add new product
//   const handleAdd = async () => {
//     if (!newProduct.name || !newProduct.price) {
//       toast.error("Fill all required fields");
//       return;
//     }
//     try {
//       const retailerId = localStorage.getItem("userId");
//       await addProduct({ ...newProduct, retailerId }); // attach retailerId
//       toast.success("Product added!");
//       setNewProduct({
//         name: "",
//         price: "",
//         quantity: "",
//         brand: "",
//         size: "",
//         imageUrl: "",
//       });
//       fetchProducts();
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to add product");
//     }
//   };

  

//   // ❌ Delete product
//   const handleDelete = async (id) => {
//     try {
//       await deleteProduct(id);
//       toast.success("Product deleted!");
//       fetchProducts();
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to delete product");
//     }
//   };

//   return (
//     <div className="card p-3 shadow-sm mt-4">
//       <h4>My Products 📦</h4>

//       {/* ➕ Add Product */}
//       <div className="d-flex flex-wrap gap-2 mb-3">
//         <input
//           placeholder="Name"
//           className="form-control"
//           value={newProduct.name}
//           onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
//         />
//         <input
//           placeholder="Price"
//           className="form-control"
//           value={newProduct.price}
//           onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
//         />
//         <input
//           placeholder="Quantity"
//           className="form-control"
//           value={newProduct.quantity}
//           onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
//         />
//         <input
//           placeholder="Brand"
//           className="form-control"
//           value={newProduct.brand}
//           onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
//         />
//         <input
//           placeholder="Size (e.g. 20L)"
//           className="form-control"
//           value={newProduct.size}
//           onChange={(e) => setNewProduct({ ...newProduct, size: e.target.value })}
//         />
//         <input
//           placeholder="Image URL"
//           className="form-control"
//           value={newProduct.imageUrl}
//           onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
//         />
//         <button className="btn btn-primary" onClick={handleAdd}>
//           Add
//         </button>
//       </div>

//       {/* 📊 Products Table */}
//       <table className="table table-striped table-hover">
//         <thead>
//           <tr>
//             <th>#</th>
//             <th>Name</th>
//             <th>Price</th>
//             <th>Qty</th>
//             <th>Image</th>
//             <th>Brand</th>
//             <th>Size</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {products.map((p, idx) => (
//             <tr key={p.id}>
//               <td>{idx + 1}</td>
//               <td>{p.name}</td>
//               <td>₹{p.price}</td>
//               <td>{p.quantity}</td>
//               <td>
//                 <img src={p.imageUrl || "https://via.placeholder.com/50"} alt="product" width="50" height="50" />
//               </td>
//               <td>{p.brand}</td>
//               <td>{p.size}</td>
//               <td className="d-flex gap-2">
//                 <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>
//                   Delete
//                 </button>
//                 <button className="btn btn-warning btn-sm" onClick={() => setSelectedProduct(p)}>
//                   Edit
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {/* ✏️ Edit Component */}
//       {selectedProduct && (
//         <EditProduct
//           product={selectedProduct}
//           onClose={() => setSelectedProduct(null)}
//           onUpdate={fetchProducts}
//         />
//       )}
//     </div>
//   );
// };

// export default RetailerProducts;

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import API from "../../api/axios";
import EditProduct from "./EditProduct";

const RetailerProducts = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    quantity: "",
    brand: "",
    size: "",
    imageUrl: "",
    description: ""
  });
  const [selectedProduct, setSelectedProduct] = useState(null);

  // 🔹 Fetch products for this logged-in retailer
  const fetchProducts = async () => {
    try {
      const res = await API.get("/retailer/products"); // ✅ backend returns only this retailer's products
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ➕ Add new product
  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.price) {
      toast.error("Name and Price are required");
      return;
    }

    try {
      await API.post("/retailer/products", newProduct); // ✅ backend sets retailerId automatically
      toast.success("Product added successfully!");
      setNewProduct({
        name: "",
        price: "",
        quantity: "",
        brand: "",
        size: "",
        imageUrl: "",
        description: ""
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("Failed to add product");
    }
  };

  // ❌ Delete product
  const handleDeleteProduct = async (id) => {
    try {
      await API.delete(`/retailer/products/${id}`); // ✅ backend checks ownership
      toast.success("Product deleted successfully!");
      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4">
        <h3 className="mb-4">My Products 📦</h3>

        {/* ➕ Add Product */}
        <div className="d-flex flex-wrap gap-2 mb-4">
          {["name", "price", "quantity", "brand", "size", "imageUrl", "description"].map((field) => (
            <input
              key={field}
              placeholder={field === "imageUrl" ? "Image URL" : field.charAt(0).toUpperCase() + field.slice(1)}
              className="form-control"
              value={newProduct[field]}
              onChange={(e) => setNewProduct({ ...newProduct, [field]: e.target.value })}
            />
          ))}

          <button className="btn btn-primary" onClick={handleAddProduct}>
            Add
          </button>
        </div>

        {/* 📊 Products Table */}
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Image</th>
                <th>Brand</th>
                <th>Size</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center text-muted">
                    No products found
                  </td>
                </tr>
              ) : (
                products.map((p, idx) => (
                  <tr key={p.id}>
                    <td>{idx + 1}</td>
                    <td>{p.name}</td>
                    <td>₹{p.price}</td>
                    <td>{p.quantity}</td>
                    <td>
                      <img
                        src={p.imageUrl || "https://via.placeholder.com/50"}
                        alt={p.name}
                        width="50"
                        height="50"
                        className="rounded"
                      />
                    </td>
                    <td>{p.brand}</td>
                    <td>{p.size}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm me-4"
                        onClick={() => handleDeleteProduct(p.id)}
                      >Delete
                      </button>
                      
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => setSelectedProduct(p)}
                      >Edit
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ✏️ Edit Product Modal */}
        {selectedProduct && (
          <EditProduct
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onUpdate={fetchProducts} // refresh list after edit
          />
        )}
      </div>
    </div>
  );
};

export default RetailerProducts;