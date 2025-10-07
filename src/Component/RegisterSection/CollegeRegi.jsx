import React, { useContext, useState, useEffect } from "react";
import { useNavigate ,useLocation} from "react-router-dom";
import { FormContext } from "../../Context/FormContext";
import { FiChevronDown } from "react-icons/fi";
import ENDPOINTS from "../../Config/Endpoints";
import { apiPost } from "../../Config/ApiService/ApiService";
import { IoArrowBack } from "react-icons/io5";

export default function CollegeRegi() {

  const navigate = useNavigate();

  const {
    userType,
    formData,
    resetForm,
    updateField,
    errors,
    setFieldError,
    clearFieldError,
    
  } = useContext(FormContext);

  const [stateSearch, setStateSearch] = useState("");
  const [showStateDropdown, setShowStateDropdown] = useState(false);

  const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Delhi",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
  ];

  const filteredStates = states.filter((state) =>
    state.toLowerCase().includes(stateSearch.toLowerCase())
  );

  useEffect(() => {
    if (!formData.collegeName) updateField("collegeName", "");
    if (!formData.mobile) updateField("mobile", "");
    if (!formData.state) updateField("state", "");
    else setStateSearch(formData.state); // Sync input value with selected state
    if (!formData.email) updateField("email", "");
    if (!formData.contactPersonName) updateField("contactPersonName", "");
    if (!formData.department) updateField("department", "");
    if (!formData.password) updateField("password", "");
    if (!formData.confirmPassword) updateField("confirmPassword", "");
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateField(name, value);
    if (errors[name]) clearFieldError(name);
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.collegeName)
      newErrors.collegeName = "College Name is required";
    if (!/^[6-9]\d{9}$/.test(formData.mobile))
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    if (!formData.state) newErrors.state = "State is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!formData.contactPersonName)
      newErrors.contactPersonName = "Contact Person Name is required";
    if (!formData.department) newErrors.department = "Department is required";
    if (!formData.password || formData.password.length < 8)
      newErrors.password = "Password must be at least 8 characters";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    Object.entries(newErrors).forEach(([field, msg]) => {
      setFieldError(field, msg);
    });

    Object.keys(errors).forEach((field) => {
      if (!newErrors[field]) clearFieldError(field);
    });

    return Object.keys(newErrors).length === 0;
  };






const location = useLocation();
  const mobile = location.state?.mobile;



  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validate()) {
    console.log("Validation failed", errors, formData);
    return;
  }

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
    collegeName: formData.collegeName,
    email: formData.email,
    mobile: mobileWithCountryCode,
    password: formData.password,
    contactPersonName: formData.contactPersonName, // ✅ fixed here
    department: formData.department,
    state: formData.state,
  };

  try {
    console.log("Submitting payload:", payload);


    const response = await apiPost(ENDPOINTS.REGISTER_USER, payload);
    console.log("API Response:", response);

    if (response.status === true) {
      alert(response.message || "Registration successful!");
      navigate("/");
      resetForm();
    } else {
      alert(response.message || "Registration failed");
    }
  } catch (error) {
    alert("Something went wrong. Please try again.");
    console.error("Registration error:", error);
  }
};



  const getUserTypeSvg = () => {
    switch (userType) {
      case "Student":
        return "/Logosection/Student.svg";
      case "Professional":
        return "/Logosection/Professional.svg";
      case "College":
      default:
        return "/Logosection/College.svg";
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
          className="w-28 sm:w-32 md:w-36 h-auto"
        />
      </div>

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
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          autoComplete="off"
        >
          {/* Name */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
             College Name
            </label>
            <input
              type="text"
              value={formData.collegeName}
               onChange={(e) => {
                const value = e.target.value;
                if (/^[a-zA-Z\s]*$/.test(value)) {
                  updateField("collegeName", value);
                } else {
                  toast.error("Only letters and spaces are allowed");
                }
              }}
              placeholder="Name"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.collegeName ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.collegeName && (
              <p className="text-red-500 text-xs mt-1">{errors.collegeName}</p>
            )}
          </div>


          {/* Mobile */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1" autoComplete="off">
              Mobile Number
            </label>
            <input
              type="tel"
              value={formData.mobile}
              onChange={(e) => updateField("mobile", e.target.value)}
              placeholder="Mobile Number"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.mobile ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.mobile && (
              <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
            )}
          </div>



    
      
          
       {/* State  */}
<div className="relative">
  <label className="block text-xs font-medium text-gray-900 mb-1">
    State 
  </label>
  <div
    className={`w-full flex items-center bg-gray-100 rounded px-3 py-2 text-xs focus-within:ring-2 focus-within:ring-yellow-500 ${
      errors.state ? "border-2 border-red-500" : ""
    }`}
    onClick={() => setShowStateDropdown(!showStateDropdown)}
  >
    <input
      type="text"
      value={stateSearch}
      onChange={(e) => {
        setStateSearch(e.target.value);
        updateField("state", e.target.value);
        if (errors.state) clearFieldError("state");
        setShowStateDropdown(true);
      }}
      placeholder="Select or search state"
      className="bg-transparent w-full focus:outline-none"
    />
    <FiChevronDown className="ml-2 text-gray-600" />
  </div>

  {showStateDropdown && filteredStates.length > 0 && (
    <ul className="absolute z-10 bg-white border border-gray-200 mt-1 max-h-40 overflow-auto rounded w-full shadow">
      {filteredStates.map((state, index) => (
        <li
          key={index}
          onClick={() => {
            updateField("state", state);
            setStateSearch(state);
            setShowStateDropdown(false);
            clearFieldError("state");
          }}
          className="px-3 py-2 text-xs hover:bg-yellow-100 cursor-pointer"
        >
          {state}
        </li>
      ))}
    </ul>
  )}
  {errors.state && (
    <p className="text-red-500 text-xs mt-1">{errors.state}</p>
  )}
</div>

      {/* Email */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="Email"
              autoComplete="off"
              className={` w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2  focus:ring-yellow-500 ${
                errors.email ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>
 

        {/*Contact person Name */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Contact Person Name
            </label>
            <input
              type="text"
              value={formData.contactPersonName}
               onChange={(e) => {
                const value = e.target.value;
                if (/^[a-zA-Z\s]*$/.test(value)) {
                  updateField("contactPersonName", value);
                } else {
                  toast.error("Only letters and spaces are allowed");
                }
              }}
              placeholder="Enter name of contact person"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.contactPersonName ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.contactPersonName && (
              <p className="text-red-500 text-xs mt-1">{errors.contactPersonName}</p>
            )}
          </div>
          {/* Department */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Department
            </label>
            <input
              type="text"
              value={formData.department}
              onChange={(e) => updateField("department", e.target.value)}
              placeholder="Enter your department"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.department ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.department && (
              <p className="text-red-500 text-xs mt-1">{errors.department}</p>
            )}
          </div>


          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
             Create Password
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => updateField("password", e.target.value)}
              placeholder="Min 8 characters"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.password ? "border-2 border-red-500" : ""
              }`}
            />
            <p className="text-gray-500 text-xs mt-1">
              At least 1 uppercase, 1 number, 1 special char
            </p>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Re-Enter Password
            </label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => updateField("confirmPassword", e.target.value)}
              placeholder="Repeat password"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.confirmPassword ? "border-2 border-red-500" : ""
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

























// import React, { useState } from "react";

// export default function CollegeRegi() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     organization: "",
//     state: "",
//     area: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [errors, setErrors] = useState({});

 

//   // Update form field
//   const updateField = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//     setErrors((prev) => ({ ...prev, [field]: "" })); // clear error on change
//   };

//   // Simple validation example on submit
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     let newErrors = {};
//     if (!formData.name.trim()) newErrors.name = "Name is required";
//     if (!formData.email.trim()) newErrors.email = "Email is required";
//     // Add your other validations here...

//     if (formData.password !== formData.confirmPassword)
//       newErrors.confirmPassword = "Passwords do not match";

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     alert("Form submitted successfully!");
//     // Your submit logic here
//   };

//   return (
//     <div
//       className="min-h-screen bg-cover bg-center relative px-3 flex justify-center"
//       style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
//     >
//       {/* Responsive Logo */}
//       <div className="w-full flex justify-center sm:justify-end absolute top-3 px-3 z-20">
//         <img
//           src="/Logosection/OLlogo.png"
//           alt="Logo"
//           className="w-28 sm:w-32 md:w-36 h-auto"
//         />
//       </div>

//       <div className="bg-white w-full max-w-sm sm:max-w-md p-4 sm:p-5 rounded-xl shadow-md mt-20 mb-20">
//         {/* Heading */}
//         <h1 className="text-center text-base sm:text-lg font-bold mb-1">
//           Registration
//         </h1>
//         <p className="text-center text-xs sm:text-sm text-gray-600 mb-4">
//           Please Enter Your Information
//         </p>

//         {/* UserType Badge */}
//         <div className="flex justify-center mb-4">
//           <div className="border border-[#CDA301] rounded-lg p-2 flex flex-col items-center">
//             <img
//               src={`/Logosection/${userType}.svg`}
//               alt={userType}
//               className="w-6 h-6 mb-1"
//             />
//             <span className="text-xs font-medium text-[#CDA301]">{userType}</span>
//           </div>
//         </div>

//         {/* Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="grid grid-cols-1 sm:grid-cols-2 gap-3"
//           autoComplete="off"
//         >
//           {/* Name */}
//           <div>
//             <label className="block text-xs font-medium text-gray-900 mb-1">
//               Name
//             </label>
//             <input
//               type="text"
//               value={formData.name}
//               onChange={(e) => updateField("name", e.target.value)}
//               placeholder="Name"
//               className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.name ? "border-2 border-red-500" : ""
//               }`}
//             />
//             {errors.name && (
//               <p className="text-red-500 text-xs mt-1">{errors.name}</p>
//             )}
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-xs font-medium text-gray-900 mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               value={formData.email}
//               onChange={(e) => updateField("email", e.target.value)}
//               placeholder="Email"
//               className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.email ? "border-2 border-red-500" : ""
//               }`}
//             />
//             {errors.email && (
//               <p className="text-red-500 text-xs mt-1">{errors.email}</p>
//             )}
//           </div>

//           {/* Current Organization */}
//           <div className="sm:col-span-2">
//             <label className="block text-xs font-medium text-gray-900 mb-1">
//               Current Organization
//             </label>
//             <input
//               type="text"
//               value={formData.organization}
//               onChange={(e) => updateField("organization", e.target.value)}
//               placeholder="Organization"
//               className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.organization ? "border-2 border-red-500" : ""
//               }`}
//             />
//             {errors.organization && (
//               <p className="text-red-500 text-xs mt-1">{errors.organization}</p>
//             )}
//           </div>

//           {/* State */}
//           <div>
//             <label className="block text-xs font-medium text-gray-900 mb-1">
//               State of Enrollment
//             </label>
//             <input
//               type="text"
//               value={formData.state}
//               onChange={(e) => updateField("state", e.target.value)}
//               placeholder="State"
//               className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.state ? "border-2 border-red-500" : ""
//               }`}
//             />
//             {errors.state && (
//               <p className="text-red-500 text-xs mt-1">{errors.state}</p>
//             )}
//           </div>

//           {/* Area of Practice */}
//           <div>
//             <label className="block text-xs font-medium text-gray-900 mb-1">
//               Area of Practice
//             </label>
//             <input
//               type="text"
//               value={formData.area}
//               onChange={(e) => updateField("area", e.target.value)}
//               placeholder="Area of Practice"
//               className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.area ? "border-2 border-red-500" : ""
//               }`}
//             />
//             {errors.area && (
//               <p className="text-red-500 text-xs mt-1">{errors.area}</p>
//             )}
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-xs font-medium text-gray-900 mb-1">
//               Password
//             </label>
//             <input
//               type="password"
//               value={formData.password}
//               onChange={(e) => updateField("password", e.target.value)}
//               placeholder="Min 8 chars"
//               className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.password ? "border-2 border-red-500" : ""
//               }`}
//             />
//             <p className="text-gray-500 text-xs mt-1">
//               1 uppercase, 1 number, 1 special char
//             </p>
//             {errors.password && (
//               <p className="text-red-500 text-xs mt-1">{errors.password}</p>
//             )}
//           </div>

//           {/* Confirm Password */}
//           <div>
//             <label className="block text-xs font-medium text-gray-900 mb-1">
//               Confirm Password
//             </label>
//             <input
//               type="password"
//               value={formData.confirmPassword}
//               onChange={(e) => updateField("confirmPassword", e.target.value)}
//               placeholder="Repeat password"
//               className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.confirmPassword ? "border-2 border-red-500" : ""
//               }`}
//             />
//             {errors.confirmPassword && (
//               <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
//             )}
//           </div>

//           {/* Submit Button */}
//           <div className="sm:col-span-2">
//             <button
//               type="submit"
//               className="w-full mt-4 py-2 bg-black text-white text-sm font-semibold rounded hover:bg-gray-900 transition"
//             >
//               Signup
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }
