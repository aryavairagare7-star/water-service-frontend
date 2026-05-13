// import React, { useEffect, useState } from "react";
// import RetailersTable from "../components/admin/RetailersTable";
// import { getAdminStats } from "../api/adminApi";
// import StatsCard from "../components/StatsCard";
// import OrdersTable from "../components/admin/OrdersTable";
// import PaymentsTable from "../components/admin/PaymentsTable";

// const AdminDashboard = () => {
//   const [stats, setStats] = useState({
//     totalRetailers: 0,
//     totalOrders: 0,
//     commission: 0,
//   });

//   const fetchStats = async () => {
//     try {
//       const res = await getAdminStats();
//       setStats(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   return (
//     <div className="container mt-4">
//       <h2>Admin Dashboard 👑</h2>

//       {/* 📊 Stats Cards */}
//       <div className="row mt-3">
//         <div className="col-md-4">
//           <StatsCard title="Total Retailers" value={stats.totalRetailers} icon="🏪" bgColor="bg-primary" />
//         </div>
//         <div className="col-md-4">
//           <StatsCard title="Total Orders" value={stats.totalOrders} icon="🛒" bgColor="bg-success" />
//         </div>
//         <div className="col-md-4">
//           <StatsCard title="Commission Earned" value={stats.commission} icon="💰" bgColor="bg-warning" />
//         </div>
//       </div>

//         {/* Retailers */}
//         <RetailersTable />

//         {/* Orders */}
//         <OrdersTable />

//         {/* Payments */}
//         <PaymentsTable />

//     </div>
//   );
// };

// export default AdminDashboard;

import React, { useEffect, useState } from "react";
import RetailersTable from "../components/admin/RetailersTable";
import { getAdminStats } from "../api/adminApi";
import StatsCard from "../components/StatsCard";
import OrdersTable from "../components/admin/OrdersTable";
import PaymentsTable from "../components/admin/PaymentsTable";
import "../Style/AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRetailers: 0,
    totalOrders: 0,
    commission: 0,
  });

  const fetchStats = async () => {
    try {
      const res = await getAdminStats();
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="container mt-4">
      <div className="welcome-card text-center mb-4">
        <h2>Admin Dashboard 👑</h2>
        <p className="text-muted">Overview of the platform</p>
      </div>

      {/* Stats Cards */}
      <div className="row mt-3">
        <div className="col-md-4 mb-3">
          <StatsCard title="Total Retailers" value={stats.totalRetailers} icon="🏪" bgColor="bg-primary" />
        </div>
        <div className="col-md-4 mb-3">
          <StatsCard title="Total Orders" value={stats.totalOrders} icon="🛒" bgColor="bg-success" />
        </div>
        <div className="col-md-4 mb-3">
          <StatsCard title="Commission Earned" value={stats.commission} icon="💰" bgColor="bg-warning" />
        </div>
      </div>

      {/* Tables */}
      <div className="dashboard-section mt-4">
        <h4 className="section-title">Retailers 🏪</h4>
        <RetailersTable />
      </div>

      <div className="dashboard-section mt-4">
        <h4 className="section-title">Orders 🛒</h4>
        <OrdersTable />
      </div>

      <div className="dashboard-section mt-4">
        <h4 className="section-title">Payments 💰</h4>
        <PaymentsTable />
      </div>
    </div>
  );
};

export default AdminDashboard;