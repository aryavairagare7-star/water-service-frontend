import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAllProducts } from "../api/productApi";
import { addToCart } from "../api/cartApi";
import { toast } from "react-toastify";
import "../Style/ProductDetails.css"; // We'll create this CSS file

const ProductDetails = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getAllProducts();
        const prod = res.data.find((p) => p.id === parseInt(productId));
        if (!prod) {
          toast.error("Product not found");
          navigate("/home");
        } else {
          setProduct(prod);
        }
      } catch (err) {
        toast.error("Failed to load product");
        navigate("/home");
      }
    };
    fetchProduct();
  }, [productId, navigate]);

  const handleAddToCart = async () => {
    try {
      const consumerId = localStorage.getItem("userId");

      await addToCart({
        consumerId: consumerId,
        productId: product.id,
        quantity: 1,
      });

      toast.success("Product added to cart 🛒");
      navigate("/cart"); // ✅ only navigate after adding
    } catch (err) {
      console.error(err);
      toast.error("Failed to add product to cart");
    }
  };

  if (!product) return null;

  return (
    <div className="container mt-5">
      <div className="row product-details-card shadow-sm p-4 rounded">
        {/* Product Image */}
        <div className="col-md-6 text-center mb-3 mb-md-0">
          <img
            src={product.imageUrl || "https://via.placeholder.com/400"}
            alt={product.name}
            className="img-fluid rounded product-image"
          />
        </div>

        {/* Product Info */}
        <div className="col-md-6 d-flex flex-column justify-content-center">
          <h2 className="product-name">{product.name}</h2>
          <h4 className="product-price text-success mb-3">₹ {product.price}</h4>

          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Size:</strong> {product.size}</p>
          <p><strong>Stock:</strong> {product.quantity}</p>
          <p><strong>Description:</strong> {product.description || "No description available"}</p>

          <div className="mt-4">
            <button
              className="btn btn-outline-primary btn-lg me-3"
              onClick={handleAddToCart}
            >
              Add to Cart 🛒
            </button>
            <button
              className="btn btn-outline-danger btn-lg"
              onClick={() => navigate("/home")}
            >
              Back to Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;