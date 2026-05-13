// import { Link, useNavigate } from "react-router-dom";

// function Navbar() {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   const getRole = () => {
//     return localStorage.getItem("role");
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/");
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
//       <Link className="navbar-brand" to="/home">
//         💧 WaterApp
//       </Link>

//       <button
//         className="navbar-toggler"
//         type="button"
//         data-bs-toggle="collapse"
//         data-bs-target="#navbarNav"
//       >
//         <span className="navbar-toggler-icon"></span>
//       </button>

//       <div className="collapse navbar-collapse" id="navbarNav">
//         <ul className="navbar-nav ms-auto">
//           {token && (
//             <>
//               <li className="nav-item">
//                 <Link className="nav-link" to="/home">
//                   Home
//                 </Link>
//               </li>

//               <li className="nav-item">
//                 <Link className="nav-link" to="/cart">
//                   Cart
//                 </Link>
//               </li>

//               <li className="nav-item">
//                 <Link className="nav-link" to="/ProfilePage">
//                   ProfilePage
//                 </Link>
//               </li>

//               {/* RETAILER Links */}
//               {getRole() === "RETAILER" && (
//                 <>
//                   <li className="nav-item">
//                     <Link className="nav-link" to="/retailer/dashboard">
//                       Dashboard
//                     </Link>
//                   </li>
                
//                   <li className="nav-item">
//                     <Link className="nav-link" to="/retailer/payments">
//                       Payments
//                     </Link>
//                   </li>
//                 </>
//               )}

//               {/* ADMIN Links */}
//               {getRole() === "ADMIN" && (
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/AdminDashboard">
//                     Admin
//                   </Link>
//                 </li>
                
//               )}

//               <li className="nav-item">
//                 <button className="btn btn-danger ms-2" onClick={handleLogout}>
//                   Logout
//                 </button>
//               </li>
//             </>
//           )}

//           {!token && (
//             <>
//               <li className="nav-item">
//                 <Link className="nav-link" to="/">
//                   Login
//                 </Link>
//               </li>

//               <li className="nav-item">
//                 <Link className="nav-link" to="/register">
//                   Register
//                 </Link>
//               </li>
//             </>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import { Link, useNavigate } from "react-router-dom";
import "../Style/Navbar.css"; // Custom CSS for styling

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const getRole = () => localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/home">
          💧 WaterApp
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/home">
                    Home
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link position-relative" to="/cart">
                    Cart
                    <span className="badge bg-danger ms-1"></span>
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/ProfilePage">
                    Profile
                  </Link>
                </li>

                {getRole() === "RETAILER" && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/retailer/dashboard">
                        Dashboard
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/retailer/payments">
                        Payments
                      </Link>
                    </li>
                  </>
                )}

                {getRole() === "ADMIN" && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/AdminDashboard">
                      Admin
                    </Link>
                  </li>
                )}

                <li className="nav-item">
                  <button
                    className="btn btn-outline-danger btn-sm ms-lg-3"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;