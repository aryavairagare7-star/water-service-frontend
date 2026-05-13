import { useState, useEffect } from "react";
import ProductList from "../components/ProductList";
import "../Style/ConsumerHome.css";

function ConsumerHome() {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    // Read username from localStorage when component mounts
    const storedName = localStorage.getItem("userName");
    if (storedName) setUserName(storedName);
  }, []);

  return (
    <div className="container mt-4">
      {/* Welcome Card */}
      <div className="welcome-card text-center mb-5">
        <h2 className="welcome-title">Welcome, {userName} 👋</h2>
        <p className="welcome-subtitle text-muted">Happy shopping 🛒</p>
      </div>

      {/* Product List */}
      <h4 className="mb-3">Featured Products</h4>
      <div className="product-list-container">
        <ProductList />
      </div>
    </div>
  );
}

export default ConsumerHome;