// import React, { useState,useContext } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';
// import { useNavigate } from "react-router-dom";
// import { apiPost } from "../../Config/ApiService/ApiService";
// import ENDPOINTS from "../../Config/Endpoints";
// import { FormContext } from "../../Context/FormContext";

// export default function AdminLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//  const {
//   admin ,
//   setadmin
//  } = useContext(FormContext);





//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       toast.error("Please enter both email and password");
//       return;
//     }

//     try {
//       const res = await apiPost(ENDPOINTS.ADMIN_LOGIN, { email, password });

//       if (res?.status) {
//         localStorage.setItem("adminToken", res.token);
//         setadmin("Admin");
//         toast.success("Login successful!");
       


//         // Redirect after short delay
//         setTimeout(() => {
//           navigate("/admin/dashboard");
//         }, 1000);
//       } else {
//         toast.error(res?.message || "Login failed");
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Server error during login");
//     }
//   };

//   return (
//     <div
//       className="min-h-screen bg-cover bg-center relative px-3 flex justify-center items-center"
//       style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
//     >
//       {/* Logo */}
//       <div className="w-full flex justify-center sm:justify-end absolute top-3 px-3 z-20">
//         <img
//           src="/Logosection/OLlogo.png"
//           alt="Logo"
//           className="w-36 h-auto"
//         />
//       </div>

//       {/* Login Card */}
//       <div className="bg-white w-full max-w-sm p-6 rounded-xl shadow-lg mt-20 mb-20 z-10">
//         <h2 className="text-center text-xl font-bold mb-2">Admin Login</h2>
//         <p className="text-center text-sm text-gray-600 mb-4">Welcome back, Admin!</p>

//         <form onSubmit={handleLogin} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               className="w-full px-3 py-2 text-sm rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
//               placeholder="admin@gmail.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Password
//             </label>
//             <input
//               type="password"
//               className="w-full px-3 py-2 text-sm rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
//               placeholder="Enter password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-black text-white py-2 rounded text-sm font-semibold hover:bg-gray-900 transition"
//           >
//             Login
//           </button>
//         </form>
//       </div>

//       <ToastContainer />
//     </div>
//   );
// }













// src/Pages/AdminLogin.js

import React, { useState, useContext } from "react";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";
import { apiPost } from "../../Config/ApiService/ApiService";
import ENDPOINTS from "../../Config/Endpoints";
import { FormContext } from "../../Context/FormContext";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const { setUserType } = useContext(FormContext); // ✅ Using context

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    try {
      const res = await apiPost(ENDPOINTS.ADMIN_LOGIN, { email, password });

      if (res?.status) {
        // ✅ Store admin token and set userType
        localStorage.setItem("adminToken", res.token);
        setUserType("Admin");

        toast.success("Login successful!");

        // ✅ Redirect after delay
        setTimeout(() => {
          navigate("/admin/dashboard");
        }, 1000);
      } else {
        toast.error(res?.message || "Login failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Server error during login");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative px-3 flex justify-center items-center"
      style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
    >
      {/* Logo */}
      <div className="w-full flex justify-center sm:justify-end absolute top-3 px-3 z-20">
        <img
          src="/Logosection/OLlogo.png"
          alt="Logo"
          className="w-36 h-auto"
        />
      </div>

      {/* Login Card */}
      <div className="bg-white w-full max-w-sm p-6 rounded-xl shadow-lg mt-20 mb-20 z-10">
        <h2 className="text-center text-xl font-bold mb-2">Admin Login</h2>
        <p className="text-center text-sm text-gray-600 mb-4">Welcome back, Admin!</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 text-sm rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 text-sm rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded text-sm font-semibold hover:bg-gray-900 transition"
          >
            Login
          </button>
        </form>
      </div>

      <ToastContainer />
    </div>
  );
}
