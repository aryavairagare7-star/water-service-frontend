// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { toast } from "react-toastify";
// import API from "../api/axios";

// function Register() {

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "CONSUMER"
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await API.post("/auth/register", form);

//       toast.success("Registration successful!");

//       navigate("/");

//     } catch (err) {
//       toast.error(err.response?.data || "Registration failed");
//     }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center vh-100">
//       <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "450px" }}>
//         <h3 className="text-center mb-4">Register</h3>

//         <form onSubmit={handleSubmit}>

//           {/* Name */}
//           <div className="mb-3">
//             <label>Name</label>
//             <input
//               type="text"
//               name="name"
//               className="form-control"
//               placeholder="Enter your name"
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {/* Email */}
//           <div className="mb-3">
//             <label>Email</label>
//             <input
//               type="email"
//               name="email"
//               className="form-control"
//               placeholder="Enter email"
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {/* Password */}
//           <div className="mb-3">
//             <label>Password</label>
//             <input
//               type="password"
//               name="password"
//               className="form-control"
//               placeholder="Enter password"
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {/* Role */}
//           <div className="mb-3">
//             <label>Register As</label>
//             <select
//               name="role"
//               className="form-control"
//               onChange={handleChange}
//             >
//               <option value="CONSUMER">Consumer</option>
//               <option value="RETAILER">Retailer</option>
//             </select>
//           </div>

//           <button className="btn btn-success w-100">
//             Register
//           </button>

//         </form>

//         <p className="mt-3 text-center">
//           Already have an account?{" "}
//           <Link to="/">Login</Link>
//         </p>

//       </div>

//     </div>
//   );
// }

// export default Register;

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../api/axios";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "CONSUMER" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      toast.success("Registration successful!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-5 shadow-lg" style={{ maxWidth: "450px", width: "100%" }}>
        <h3 className="text-center mb-4">Register</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Name</label>
            <input type="text" name="name" className="form-control" placeholder="Enter your name" onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input type="email" name="email" className="form-control" placeholder="Enter email" onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input type="password" name="password" className="form-control" placeholder="Enter password" onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label>Register As</label>
            <select name="role" className="form-control" onChange={handleChange}>
              <option value="CONSUMER">Consumer</option>
              <option value="RETAILER">Retailer</option>
            </select>
          </div>

          <button className="btn btn-outline-success w-100 btn-lg">Register</button>
        </form>

        <p className="mt-3 text-center">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;