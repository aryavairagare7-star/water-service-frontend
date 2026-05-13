// import React, { useState } from "react";
// import { addProduct } from "../api/productApi";
// import { toast } from "react-toastify";

// const ProductModal = ({ onClose, onProductAdded }) => {
//   const retailerId = localStorage.getItem("userId");

//   const [form, setForm] = useState({
//     name: "",
//     brand: "",
//     size: "",
//     price: "",
//     imageUrl: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await addProduct({ ...form, retailerId });
//       toast.success("Product added!");
//       onProductAdded(); // Refresh product table
//       onClose(); // Close modal
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to add product");
//     }
//   };

//   return (
//     <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
//       <div className="modal-dialog">
//         <div className="modal-content">
//           <div className="modal-header">
//             <h5 className="modal-title">Add New Product</h5>
//             <button type="button" className="btn-close" onClick={onClose}></button>
//           </div>
//           <form onSubmit={handleSubmit}>
//             <div className="modal-body">
//               <div className="mb-3">
//                 <label className="form-label">Name</label>
//                 <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Brand</label>
//                 <input type="text" className="form-control" name="brand" value={form.brand} onChange={handleChange} required />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Size</label>
//                 <input type="text" className="form-control" name="size" value={form.size} onChange={handleChange} required />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Price</label>
//                 <input type="number" className="form-control" name="price" value={form.price} onChange={handleChange} required />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label">Image URL</label>
//                 <input type="text" className="form-control" name="imageUrl" value={form.imageUrl} onChange={handleChange} />
//               </div>
//             </div>
//             <div className="modal-footer">
//               <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
//               <button type="submit" className="btn btn-primary">Add Product</button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductModal;

import React, { useState, useEffect } from "react";
import { addProduct, updateProduct } from "../api/productApi";
import { toast } from "react-toastify";

const ProductModal = ({ onClose, onProductSaved, product }) => {
  const retailerId = localStorage.getItem("userId");

  const [form, setForm] = useState({
    name: "",
    brand: "",
    size: "",
    price: "",
    imageUrl: "",
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        brand: product.brand,
        size: product.size,
        price: product.price,
        imageUrl: product.imageUrl || "",
      });
    }
  }, [product]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (product) {
        // Edit product
        await updateProduct(product.id, { ...form, retailerId });
        toast.success("Product updated!");
      } else {
        // Add product
        await addProduct({ ...form, retailerId });
        toast.success("Product added!");
      }

      onProductSaved();
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save product");
    }
  };

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{product ? "Edit Product" : "Add Product"}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Brand</label>
                <input type="text" className="form-control" name="brand" value={form.brand} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Size</label>
                <input type="text" className="form-control" name="size" value={form.size} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Price</label>
                <input type="number" className="form-control" name="price" value={form.price} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Image URL</label>
                <input type="text" className="form-control" name="imageUrl" value={form.imageUrl} onChange={handleChange} />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">{product ? "Update Product" : "Add Product"}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;