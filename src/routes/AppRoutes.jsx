import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ConsumerHome from "../pages/ConsumerHome";
import Cart from "../pages/CartPage";
import Checkout from "../pages/Checkout";
import OrderHistory from "../pages/OrderHistory";
import RetailerPayments from "../pages/RetailerPayments";
import AdminDashboard from "../pages/AdminDashboard";
import RetailerDashboard from "../pages/RetailerDashboard";
import ProfilePage from "../pages/ProfilePage";
import DeletedPage from "../pages/DeletedPage";
import ProductDetails from "../pages/ProductDetails";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<ConsumerHome />} />
      <Route path="/cart" element={<Cart />} /> 
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/orders" element={<OrderHistory />} />
      <Route path="/retailer/payments" element={<RetailerPayments />} />
      <Route path="/AdminDashboard" element={<AdminDashboard />} />
      <Route path="/retailer/dashboard" element={<RetailerDashboard />} />
      <Route path="/ProfilePage" element={<ProfilePage />} />
      <Route path="/account-deleted" element={<DeletedPage />} />
      <Route path="/product/:productId" element={<ProductDetails />} />
    </Routes>
  );
}

export default AppRoutes;