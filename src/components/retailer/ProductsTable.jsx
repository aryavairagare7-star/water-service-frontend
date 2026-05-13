import React, { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../api/productApi";
import { toast } from "react-toastify";
import ProductModal from "./ProductModal";

const ProductTable = () => {
  const retailerId = localStorage.getItem("userId");
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchProducts = async () => {
    try {
      const res = await getProducts(retailerId);
      setProducts(res.data);
    } catch (err) {
      toast.error("Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      toast.success("Product deleted");
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error("Failed to delete product");
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleProductSaved = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="mt-4">
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Brand</th>
            <th>Size</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.brand}</td>
              <td>{p.size}</td>
              <td>₹ {p.price}</td>
              <td>
                <button className="btn btn-sm btn-primary me-2" onClick={() => handleEdit(p)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingProduct && (
        <ProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onProductSaved={handleProductSaved}
        />
      )}
    </div>
  );
};

export default ProductTable;