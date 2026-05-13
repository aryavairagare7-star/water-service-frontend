// import React from "react";

// const DeletedPage = () => {
//   return (
//     <div className="container text-center mt-5">
//       <h2>Account Deleted ❌</h2>
//       <p>Your account has been successfully deleted.</p>

//       <a href="/register" className="btn btn-primary mt-3">
//         Create New Account
//       </a>
//     </div>
//   );
// };

// export default DeletedPage;

import React from "react";

const DeletedPage = () => {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center vh-100">
      <div className="card p-5 shadow-lg text-center">
        <h2 className="text-danger">Account Deleted ❌</h2>
        <p>Your account has been successfully deleted.</p>
        <a href="/register" className="btn btn-primary mt-3 btn-lg">Create New Account</a>
      </div>
    </div>
  );
};

export default DeletedPage;