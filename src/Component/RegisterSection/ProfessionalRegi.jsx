// import React, { useContext } from "react";
// import { FormContext } from "../../Context/FormContext";
// import ENDPOINTS from "../../Config/endpoints";
// import { apiPost } from "../../Config/ApiService/ApiService";
// import { useNavigate } from "react-router-dom";

// export default function ProfessionalRegi() {

//   const navigate = useNavigate();

//   const {
//     userType,
//     formData,
//     updateField,
//     errors,
//     setFieldError,
//     clearFieldError,
//   } = useContext(FormContext);

//   const validate = () => {
//     let valid = true;

//     Object.keys(errors).forEach((field) => clearFieldError(field));

//     if (!formData.name?.trim()) {
//       setFieldError("name", "Name is required");
//       valid = false;
//     }

//     if (!formData.email) {
//       setFieldError("email", "Email is required");
//       valid = false;
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       setFieldError("email", "Enter a valid email");
//       valid = false;
//     }

//     if (!formData.organization?.trim()) {
//       setFieldError("organization", "Organization is required");
//       valid = false;
//     }

//     if (!formData.state?.trim()) {
//       setFieldError("state", "State is required");
//       valid = false;
//     }

//     if (!formData.area?.trim()) {
//       setFieldError("area", "Area of practice is required");
//       valid = false;
//     }

//     if (!formData.password) {
//       setFieldError("password", "Password is required");
//       valid = false;
//     } else if (
//       !/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
//         formData.password
//       )
//     ) {
//       setFieldError(
//         "password",
//         "Password must be at least 8 chars, include 1 uppercase, 1 number & 1 special char"
//       );
//       valid = false;
//     }

//     if (formData.confirmPassword !== formData.password) {
//       setFieldError("confirmPassword", "Passwords do not match");
//       valid = false;
//     }

//     return valid;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     updateField(name, value);
//     clearFieldError(name);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validate()) return;

//     if (!formData.mobile) {
//       alert("Mobile number is missing. Please restart registration.");
//       return;
//     }

//     // Add +91 if not already present
//     let mobileWithCountryCode = formData.mobile.trim();
//     if (!mobileWithCountryCode.startsWith("+91")) {
//       mobileWithCountryCode = "+91" + mobileWithCountryCode;
//     }

//     const payload = {
//       role: "Professional",               // role fixed to Professional
//       name: formData.name,
//       email: formData.email,
//       mobile: mobileWithCountryCode,      // mobile with +91
//       currentOrganization: formData.organization,
//       stateOfEnrollment: formData.state,
//       areaOfPractice: formData.area,
//       password: formData.password,
//     };

//     try {
//       console.log("Submitting payload:", payload);
//       const response = await apiPost(ENDPOINTS.REGISTER_USER, payload);

//       if (response.status === true) {
//         alert(response.message || "Registration successful!");
//         navigate("/");
//       } else {
//         alert(response.message || "Registration failed");
//       }
//     } catch (error) {
//       alert("Something went wrong. Please try again.");
//       console.error("Registration error:", error);
//     }
//   };


//   return (
//     <div
//   className="min-h-screen bg-cover bg-center flex flex-col justify-center items-center relative px-4 pt-20 sm:pt-0"
//   style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
// >
//   {/* ✅ Logo at the top right */}
//   <div className="w-full sm:w-auto flex justify-center sm:justify-end absolute top-2 sm:top-2 sm:right-2">
//     <img
//       src="/Logosection/OLlogo.png"
//       alt="Logo"
//       className="w-42 sm:w-48 md:w-48 lg:w-[300px] h-auto"
//     />
//   </div>

//       <div className="bg-white w-full max-w-3xl p-8 sm:p-10 rounded-3xl shadow-xl">
//         {/* Title */}
//         <h1 className="text-center text-xl sm:text-3xl font-bold mb-3">
//           Registration
//         </h1>
//         <p className="text-center text-md sm:text-xl text-gray-600 mb-10">
//           Please Enter Your Information
//         </p>


//         {/* Badge */}
//         <div className="flex justify-center mb-10">
//           <div className="border-2 border-[#CDA301] rounded-lg p-2 sm:p-5 flex flex-col items-center">
//             <img
//               src={`/Logosection/${userType}.svg`}
//               alt={userType}
//               className="w-6 h-6 sm:w-12 sm:h-12 mb-1 sm:mb-2"
//             />
//             <span className="text-xs sm:text-xl font-medium text-[#CDA301]">
//               {userType}
//             </span>
//           </div>
//         </div>


//         {/* Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="grid grid-cols-1 sm:grid-cols-2 gap-6"
//           noValidate
//         >
//           {/* Name */}
//           <div>
//             <label className="block text-sm sm:text-xl font-medium text-gray-900 mb-2">
//               Name
//             </label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name || ""}
//               onChange={handleChange}
//               placeholder="Enter full name"
//               className={`w-full px-2 sm:px-4 py-1.5 sm:py-3 rounded-lg bg-gray-100 text-sm sm:text-lg text-gray-900 placeholder-gray-400 placeholder:text-xs sm:placeholder:text-lg focus:outline-none focus:ring-2 ${errors.name ? "border-2 border-red-500" : "focus:ring-yellow-500"
//                 }`}
//             />
//             {errors.name && (
//               <p className="text-red-500 text-sm mt-1">{errors.name}</p>
//             )}
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-sm sm:text-xl font-medium text-gray-900 mb-2">
//               Email ID <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email || ""}
//               onChange={handleChange}
//               placeholder="Enter email"
//               className={`w-full px-2 sm:px-4 py-1.5 sm:py-3 rounded-lg bg-gray-100 text-sm sm:text-lg text-gray-900 placeholder-gray-400 placeholder:text-xs sm:placeholder:text-lg focus:outline-none focus:ring-2 ${errors.email ? "border-2 border-red-500" : "focus:ring-yellow-500"
//                 }`}
//             />
//             {errors.email && (
//               <p className="text-red-500 text-sm mt-1">{errors.email}</p>
//             )}
//           </div>

//           {/* Organization */}
//           <div className="sm:col-span-2">
//             <label className="block text-sm sm:text-xl font-medium text-gray-900 mb-2">
//               Current Organization
//             </label>
//             <input
//               type="text"
//               name="organization"
//               value={formData.organization || ""}
//               onChange={handleChange}
//               placeholder="Enter current organisation"
//               className={`w-full px-2 sm:px-4 py-1.5 sm:py-3 rounded-lg bg-gray-100 text-sm sm:text-lg text-gray-900 placeholder-gray-400 placeholder:text-xs sm:placeholder:text-lg focus:outline-none focus:ring-2 ${errors.organization
//                 ? "border-2 border-red-500"
//                 : "focus:ring-yellow-500"
//                 }`}
//             />
//             {errors.organization && (
//               <p className="text-red-500 text-sm mt-1">{errors.organization}</p>
//             )}
//           </div>

//           {/* State */}
//           <div>
//             <label className="block text-sm sm:text-xl font-medium text-gray-900 mb-2">
//               State of Enrollment
//             </label>
//             <input
//               type="text"
//               name="state"
//               value={formData.state || ""}
//               onChange={handleChange}
//               placeholder="Enter state"
//               className={`w-full px-2 sm:px-4 py-1.5 sm:py-3 rounded-lg bg-gray-100 text-sm sm:text-lg text-gray-900 placeholder-gray-400 placeholder:text-xs sm:placeholder:text-lg focus:outline-none focus:ring-2 ${errors.state ? "border-2 border-red-500" : "focus:ring-yellow-500"
//                 }`}
//             />
//             {errors.state && (
//               <p className="text-red-500 text-sm mt-1">{errors.state}</p>
//             )}
//           </div>

//           {/* Area of Practice */}
//           <div>
//             <label className="block text-sm sm:text-xl font-medium text-gray-900 mb-2">
//               Area of Practice
//             </label>
//             <input
//               type="text"
//               name="area"
//               value={formData.area || ""}
//               onChange={handleChange}
//               placeholder="Enter your area of practice"
//               className={`w-full px-2 sm:px-4 py-1.5 sm:py-3 rounded-lg bg-gray-100 text-sm sm:text-lg text-gray-900 placeholder-gray-400 placeholder:text-xs sm:placeholder:text-lg focus:outline-none focus:ring-2 ${errors.area ? "border-2 border-red-500" : "focus:ring-yellow-500"
//                 }`}
//             />
//             {errors.area && (
//               <p className="text-red-500 text-sm mt-1">{errors.area}</p>
//             )}
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-sm sm:text-xl font-medium text-gray-900 mb-2">
//               Create Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password || ""}
//               onChange={handleChange}
//               placeholder="Minimum 8 characters"
//               className={`w-full px-2 sm:px-4 py-1.5 sm:py-3 rounded-lg bg-gray-100 text-sm sm:text-lg text-gray-900 placeholder-gray-400 placeholder:text-xs sm:placeholder:text-lg focus:outline-none focus:ring-2 ${errors.password ? "border-2 border-red-500" : "focus:ring-yellow-500"
//                 }`}
//             />

//             {/* Helper message with xs on mobile, sm on PC */}
//             <p className="text-gray-500 mt-1 text-xs sm:text-sm">
//               At least 1 uppercase, 1 number, 1 special character
//             </p>

//             {errors.password && (
//               <p className="text-red-500 text-sm mt-1">{errors.password}</p>
//             )}
//           </div>


//           {/* Confirm Password */}
//           <div>
//             <label className="block text-sm sm:text-xl font-medium text-gray-900 mb-2">
//               Re-Enter Password
//             </label>
//             <input
//               type="password"
//               name="confirmPassword"
//               value={formData.confirmPassword || ""}
//               onChange={handleChange}
//               placeholder="Minimum 8 characters"
//               className={`w-full px-2 sm:px-4 py-1.5 sm:py-3 rounded-lg bg-gray-100 text-sm sm:text-lg text-gray-900 placeholder-gray-400 placeholder:text-xs sm:placeholder:text-lg focus:outline-none focus:ring-2 ${errors.confirmPassword
//                 ? "border-2 border-red-500"
//                 : "focus:ring-yellow-500"
//                 }`}
//             />
//             {errors.confirmPassword && (
//               <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
//             )}
//           </div>
//         </form>

//         {/* Submit Button */}
//         <button
//           type="submit"
//           onClick={handleSubmit}
//           className="w-full mt-8 py-2.5 sm:py-4 bg-black text-white text-base sm:text-lg font-semibold rounded-lg hover:bg-gray-900 transition"
//         >
//           Sign Up
//         </button>
//       </div>
//     </div>
//   );

// }







































































import {IoArrowBack} from "react-icons/io5";
import React, { useContext } from "react";
import { FormContext } from "../../Context/FormContext";
import ENDPOINTS from "../../Config/Endpoints";
import { apiPost } from "../../Config/ApiService/ApiService";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";


export default function ProfessionalRegi() {
  const navigate = useNavigate();

  const {
    userType,
    formData,
    updateField,
    errors,
    setFieldError,
    clearFieldError,
    resetForm,
  } = useContext(FormContext);

  useEffect(() => {
    //resetForm(); // clear all fields on mount
    // console.log("FormData on mount:", formData); // Debug log

    
  }
    , []);

const isRegistered = localStorage.getItem("isRegistered");

  if(isRegistered === "true")
    window.location.href = "/";




  const validate = () => {
    let valid = true;
    Object.keys(errors).forEach((field) => clearFieldError(field));

    if (!formData.name?.trim()) {
      setFieldError("name", "Name is required");
      valid = false;
    }
    if (!formData.email) {
      setFieldError("email", "Email is required");
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setFieldError("email", "Enter a valid email");
      valid = false;
    }
    if (!formData.organization?.trim()) {
      setFieldError("organization", "Organization is required");
      valid = false;
    }
    if (!formData.state?.trim()) {
      setFieldError("state", "State is required");
      valid = false;
    }
    if (!formData.area?.trim()) {
      setFieldError("area", "Area of practice is required");
      valid = false;
    }
    if (!formData.password) {
      setFieldError("password", "Password is required");
      valid = false;
    } else if (
      !/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        formData.password
      )
    ) {
      setFieldError(
        "password",
        "Password must be at least 8 chars, include 1 uppercase, 1 number & 1 special char"
      );
      valid = false;
    }
    if (formData.confirmPassword !== formData.password) {
      setFieldError("confirmPassword", "Passwords do not match");
      valid = false;
    }
    return valid;
  };

  const location = useLocation();
  const mobile = location.state?.mobile;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (!validate()) return;

    if (!mobile) {
      alert("Mobile number is missing. Please restart registration.");
      return;
    }

    let mobileWithCountryCode = mobile.trim();
    if (!mobileWithCountryCode.startsWith("+91")) {
      mobileWithCountryCode = "+91" + mobileWithCountryCode;
    }

    const payload = {
      role: userType,
      name: formData.name,
      email: formData.email,
      mobile: mobileWithCountryCode,
      currentOrganization: formData.organization,
      stateOfEnrollment: formData.state,
      areaOfPractice: formData.area,
      password: formData.password,
    };

    try {
      const response = await apiPost(ENDPOINTS.REGISTER_USER, payload);

      if (response.status === true) {
        alert(response.message || "Registration successful!");

        resetForm(); // Reset form after successful registration
        localStorage.setItem("isRegistered", "true"); // Store userType in localStorage
        navigate("/");
      } else {
        alert(response.message || "Registration failed");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
      console.error("Registration error:", error);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative px-3 flex justify-center"
      style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
    >
      {/* Responsive Logo */}
      <div className="w-full flex justify-center sm:justify-end absolute top-3 px-3 z-20">
        <img
          src="/Logosection/OLlogo.png"
          alt="Logo"
          className="w-36 sm:w-36 md:w-36 h-auto"
        />
      </div>

      {/* 🔙 Back Button */}
      <div className="absolute top-3 left-3 sm:left-5 z-20">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-black text-sm sm:text-base font-medium hover:text-gray-700"
        >
          <IoArrowBack disabled className="text-2xl sm:text-2xl top-3 mt-5 mr-1" />

        </button>
      </div>

      <div className="bg-white w-full max-w-sm sm:max-w-md p-4 sm:p-5 rounded-xl shadow-md mt-20 mb-20">
        {/* Heading */}
        <h1 className="text-center text-base sm:text-lg font-bold mb-1">
          Registration
        </h1>
        <p className="text-center text-xs sm:text-sm text-gray-600 mb-4">
          Please Enter Your Information
        </p>

        {/* UserType Badge */}
        <div className="flex justify-center mb-4">
          <div className="border border-[#CDA301] rounded-lg p-2 flex flex-col items-center">
            <img
              src={`/Logosection/${userType}.svg`}
              alt={userType}
              className="w-6 h-6 mb-1"
            />
            <span className="text-xs font-medium text-[#CDA301]">{userType}</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Name */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Name
            </label>
            <input
              type="text"
              autoComplete="off"
              value={formData.name || ""}
              onChange={(e) => {
                const value = e.target.value;
                if (/^[a-zA-Z\s]*$/.test(value)) {
                  updateField("name", value);
                } else {
                  toast.error("Only letters and spaces are allowed");
                }
              }}

              placeholder="Name"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.name ? "border-2 border-red-500" : ""
                }`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Email
            </label>
            <input
              type="email"
              autoComplete="off"
              value={formData.email || ""}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="Email"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.email ? "border-2 border-red-500" : ""
                }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Current Organization */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Current Organization
            </label>
            <input
              type="text"
              value={formData.organization || ""}
              onChange={(e) => {
                const value = e.target.value;
                if (/^[a-zA-Z\s]*$/.test(value)) {
                  updateField("organization", value);
                } else {
                  toast.error("Only letters and spaces are allowed");
                }
              }}
              placeholder="Organization"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.organization ? "border-2 border-red-500" : ""
                }`}
            />
            {errors.organization && (
              <p className="text-red-500 text-xs mt-1">{errors.organization}</p>
            )}
          </div>

          {/* State */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              State of Enrollment
            </label>
            <input
              type="text"
              value={formData.state || ""}
              onChange={(e) => {
                const value = e.target.value;
                if (/^[a-zA-Z\s]*$/.test(value)) {
                  updateField("state", value);
                } else {
                  toast.error("Only letters and spaces are allowed");
                }
              }}
              placeholder="State"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.state ? "border-2 border-red-500" : ""
                }`}
            />
            {errors.state && (
              <p className="text-red-500 text-xs mt-1">{errors.state}</p>
            )}
          </div>

          {/* Area of Practice */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Area of Practice
            </label>
            <input
              type="text"
              value={formData.area || ""}
              onChange={(e) => {
                const value = e.target.value;
                if (/^[a-zA-Z\s]*$/.test(value)) {
                  updateField("area", value);
                } else {
                  toast.error("Only letters and spaces are allowed");
                }
              }}
              placeholder="Area of Practice"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.area ? "border-2 border-red-500" : ""
                }`}
            />
            {errors.area && (
              <p className="text-red-500 text-xs mt-1">{errors.area}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Password
            </label>
            <input
              type="password"
              value={formData.password || ""}
              onChange={(e) => updateField("password", e.target.value)}
              placeholder="Min 8 chars"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.password ? "border-2 border-red-500" : ""
                }`}
            />
            <p className="text-gray-500 text-xs mt-1">
              1 uppercase, 1 number, 1 special char
            </p>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              value={formData.confirmPassword || ""}
              onChange={(e) => updateField("confirmPassword", e.target.value)}
              placeholder="Repeat password"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.confirmPassword ? "border-2 border-red-500" : ""
                }`}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full mt-4 py-2 bg-black text-white text-sm font-semibold rounded hover:bg-gray-900 transition"
            >
              Signup
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
