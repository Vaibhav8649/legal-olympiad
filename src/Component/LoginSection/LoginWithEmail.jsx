// import React, { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { FormContext } from "../../Context/FormContext";
// import { apiPost } from "../../Config/ApiService/ApiService";
// import ENDPOINTS from "../../Config/Endpoints";

// export default function LoginWithEmail() {
//   const navigate = useNavigate();

//   const { formData, updateField, errors, setFieldError, userType } = useContext(FormContext);

//   const email = formData.email || "";
//   const password = formData.password || "";

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{8,}$/;

//     let isValid = true;

//     // Validate Email
//     if (!email) {
//       setFieldError("email", "Email is required");
//       isValid = false;
//     } else if (!emailRegex.test(email)) {
//       setFieldError("email", "Please enter a valid email address");
//       isValid = false;
//     } else {
//       setFieldError("email", "");
//     }

//     // Validate Password
//     if (!password) {
//       setFieldError("password", "Password is required");
//       isValid = false;
//     } else if (!passwordRegex.test(password)) {
//       setFieldError(
//         "password",
//         "Password must be at least 8 characters and include uppercase, lowercase, and special character"
//       );
//       isValid = false;
//     } else {
//       setFieldError("password", "");
//     }

//     if (!isValid) return;

//     const payload = {
//       role: userType || "Student",
//       email: email.trim(),
//       password: password,
//     };

//     try {
//       const res = await apiPost(ENDPOINTS.LOGIN_ID_PASS, payload);

//       if (res.status) {
//         localStorage.setItem("token", res.token);

//         if (userType === "Student") {
//           navigate("/dashboard/student");
//         } else if (userType === "Professional") {
//           navigate("/dashboard/professional");
//         } else if (userType === "College") {
//           navigate("/dashboard/college");
//         } else {
//           alert("Unknown user type");
//         }
//       } else {
//         setFieldError("email", res.message || "Login failed");
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//       setFieldError("email", "User not found. Please register first.");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-1 sm:space-y-1">
//       {/* Email Field */}
//       <div>
//         <label className="text-xs sm:text-sm font-semibold block mb-1  sm:mb-2 text-gray-800" autoComplete="off">
//           Email ID
//         </label>
//         <input
//           type="email"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => updateField("email", e.target.value)}
//           className="w-full px-2 py-2 sm:px-3 sm:py-2 rounded-md bg-gray-100
//                      text-xs sm:text-sm text-gray-700 placeholder-gray-400
//                      focus:outline-none focus:ring-2 focus:ring-yellow-500
//                      transition"
//         />
//         {errors.email && (
//           <p className="text-red-500 text-[11px] sm:text-xs mt-1">{errors.email}</p>
//         )}
//       </div>

//       {/* Password Field */}
//       <div>
//         <label className="text-xs sm:text-sm font-semibold block mb-1 sm:mb-2 text-gray-800" autoComplete="off">
//           Password
//         </label>
//         <input
//           type="password"
//           placeholder="Enter your password"
//           value={password}
//           onChange={(e) => updateField("password", e.target.value)}
//           className="w-full px-2 py-2 sm:px-3 sm:py-2 rounded-md bg-gray-100
//                      text-xs sm:text-sm text-gray-700 placeholder-gray-400
//                      focus:outline-none focus:ring-2 focus:ring-yellow-500
//                      transition"
//         />
//         {errors.password && (
//           <p className="text-red-500 text-[11px] sm:text-xs mt-1">{errors.password}</p>
//         )}
//       </div>
//       {/* Forget Password Link */}
//       <div className="text-center mt-1">
//         <button
//           // onClick={() => navigate("/forget-password")}
//           className="text-[#ff3700] hover:underline text-xs font-semibold flex justify-end w-full mb-2"
//         >
//           Forget Password?
//         </button>
//       </div>
//       {/* Submit Button */}
//       <button
//         type="submit"
//         disabled={!!errors.email || !!errors.password || !email || !password}
//         className="w-full bg-black text-white py-2 sm:py-2.5
//                    text-xs sm:text-sm rounded-md font-semibold
//                    hover:bg-gray-900 transition
//                    disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         Login
//       </button>
//     </form>
//   );
// }



import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FormContext } from "../../Context/FormContext";
import { apiPost } from "../../Config/ApiService/ApiService";
import ENDPOINTS from "../../Config/Endpoints";

export default function LoginWithEmail() {
  const navigate = useNavigate();

  const { formData, updateField, errors, setFieldError, userType } = useContext(FormContext);

  const email = formData.email || "";
  const password = formData.password || "";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\W).{8,}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Email
    if (!email) {
      setFieldError("email", "Email is required");
      isValid = false;
    } else if (!emailRegex.test(email)) {
      setFieldError("email", "Please enter a valid email address");
      isValid = false;
    } else {
      setFieldError("email", "");
    }

    // Validate Password
    if (!password) {
      setFieldError("password", "Password is required");
      isValid = false;
    } else if (!passwordRegex.test(password)) {
      setFieldError(
        "password",
        "Password must be at least 8 characters and include uppercase, lowercase, and special character"
      );
      isValid = false;
    } else {
      setFieldError("password", "");
    }

    if (!isValid) return;

    const payload = {
      role: userType || "Student",
      email: email.trim(),
      password: password,
    };

    try {
      const res = await apiPost(ENDPOINTS.LOGIN_ID_PASS, payload);

      if (res.status) {
        localStorage.setItem("token", res.token);

        if (userType === "Student") {
          navigate("/dashboard/student");
        } else if (userType === "Professional") {
          navigate("/dashboard/professional");
        } else if (userType === "College") {
          navigate("/dashboard/college");
        } else {
          alert("Unknown user type");
        }
      } else {
        setFieldError("email", res.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      setFieldError("email", "User not found. Please register first.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-1 sm:space-y-1">
      {/* Email Field */}
      <div>
        <label className="text-xs sm:text-sm font-semibold block mb-1 sm:mb-2 text-gray-800" autoComplete="off">
          Email ID
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            const value = e.target.value;
            updateField("email", value);

            if (!value) {
              setFieldError("email", "Email is required");
            } else if (!emailRegex.test(value)) {
              setFieldError("email", "Please enter a valid email address");
            } else {
              setFieldError("email", "");
            }
          }}
          className="w-full px-2 py-2 sm:px-3 sm:py-2 rounded-md bg-gray-100
                     text-xs sm:text-sm text-gray-700 placeholder-gray-400
                     focus:outline-none focus:ring-2 focus:ring-yellow-500
                     transition"
        />
        {errors.email && (
          <p className="text-red-500 text-[11px] sm:text-xs mt-1">{errors.email}</p>
        )}
      </div>

      {/* Password Field */}
      <div>
        <label className="text-xs sm:text-sm font-semibold block mb-1 sm:mb-2 text-gray-800" autoComplete="off">
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => {
            const value = e.target.value;
            updateField("password", value);

            if (!value) {
              setFieldError("password", "Password is required");
            } else if (!passwordRegex.test(value)) {
              setFieldError(
                "password",
                "Password must be at least 8 characters and include uppercase, lowercase, and special character"
              );
            } else {
              setFieldError("password", "");
            }
          }}
          className="w-full px-2 py-2 sm:px-3 sm:py-2 rounded-md bg-gray-100
                     text-xs sm:text-sm text-gray-700 placeholder-gray-400
                     focus:outline-none focus:ring-2 focus:ring-yellow-500
                     transition"
        />
        {errors.password && (
          <p className="text-red-500 text-[11px] sm:text-xs mt-1">{errors.password}</p>
        )}
      </div>

      {/* Forget Password Link */}
      <div className="text-center mt-1">
        <button
          type="button"
          onClick={() => navigate("/forget-password")}
          className="text-[#ff3700] hover:underline text-xs font-semibold flex justify-end w-full mb-2"
        >
          Forget Password?
        </button>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={
          !!errors.email ||
          !!errors.password ||
          !emailRegex.test(email) ||
          !passwordRegex.test(password)
        }
        className="w-full bg-black text-white py-2 sm:py-2.5
                   text-xs sm:text-sm rounded-md font-semibold
                   hover:bg-gray-900 transition
                   disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Login
      </button>
    </form>
  );
}
