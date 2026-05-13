// import React, { useState } from "react";
// import { updateProduct } from "../../api/retailerApi";
// import { toast } from "react-toastify";

// const EditProduct = ({ product, onClose, onUpdate }) => {
//   const [form, setForm] = useState(product);

//   const handleUpdate = async () => {
//     try {
//       await updateProduct(form.id, form);
//       toast.success("Product updated!");
//       onUpdate();   // refresh list
//       onClose();    // close form
//     } catch (err) {
//       toast.error("Failed to update product");
//     }
//   };

//   return (
//     <div className="card p-3 mt-3">
//       <h5>Edit Product ✏️</h5>

//       <input className="form-control mb-2"
//         value={form.name}
//         onChange={(e) => setForm({ ...form, name: e.target.value })}
//       />

//       <input className="form-control mb-2"
//         value={form.price}
//         onChange={(e) => setForm({ ...form, price: e.target.value })}
//       />

//       <input className="form-control mb-2"
//         value={form.quantity}
//         onChange={(e) => setForm({ ...form, quantity: e.target.value })}
//       />

//       <input className="form-control mb-2"
//         value={form.brand}
//         onChange={(e) => setForm({ ...form, brand: e.target.value })}
//       />

//       <input className="form-control mb-2"
//         value={form.size}
//         onChange={(e) => setForm({ ...form, size: e.target.value })}
//       />

//       <input className="form-control mb-2"
//         value={form.description}
//         onChange={(e) => setForm({ ...form, description: e.target.value })}
//       />

//       <input className="form-control mb-2"
//         value={form.imageUrl}
//         onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
//       />

//       <div className="d-flex gap-2">
//         <button className="btn btn-success" onClick={handleUpdate}>
//           Update
//         </button>
//         <button className="btn btn-secondary" onClick={onClose}>
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EditProduct;


import React, { useState } from "react";
import { toast } from "react-toastify";
import API from "../../api/axios";

const EditProduct = ({ product, onClose, onUpdate }) => {
  const [form, setForm] = useState(product);

  const handleUpdate = async () => {
    try {
      await API.put(`/retailer/products/${form.id}`, form); // ✅ backend checks retailer ownership
      toast.success("Product updated!");
      onUpdate();   // refresh product list
      onClose();    // close modal
    } catch (err) {
      console.error(err);
      toast.error("Failed to update product");
    }
  };

  return (
    <div className="card p-3 mt-3">
      <h5>Edit Product ✏️</h5>

      <input className="form-control mb-2"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input className="form-control mb-2"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <input className="form-control mb-2"
        value={form.quantity}
        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
      />

      <input className="form-control mb-2"
        value={form.brand}
        onChange={(e) => setForm({ ...form, brand: e.target.value })}
      />

      <input className="form-control mb-2"
        value={form.size}
        onChange={(e) => setForm({ ...form, size: e.target.value })}
      />

      <input className="form-control mb-2"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input className="form-control mb-2"
        value={form.imageUrl}
        onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
      />

      <div className="d-flex gap-2">
        <button className="btn btn-success" onClick={handleUpdate}>
          Update
        </button>
        <button className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default EditProduct;