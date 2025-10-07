import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import { useEffect } from "react";
import React, { useContext, useState } from "react";
import { IoChevronDown } from "react-icons/io5";
import { FormContext } from "../../Context/FormContext";
import { apiPost, apiGet } from "../../Config/ApiService/ApiService";
import ENDPOINTS from "../../Config/Endpoints";
import { useNavigate, useLocation } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";

export default function StudentRegi() {
  const navigate = useNavigate();

  const location = useLocation();
  const mobile = location.state?.mobile || "";

  const {
    formData,
    resetForm,
    updateField,
    errors,
    setFieldError,
    clearFieldError,
    userType,


  } = useContext(FormContext);

  const [collegeSearch, setCollegeSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);



  const [collegesList, setCollegesList] = useState([]);
  const [isLoadingColleges, setIsLoadingColleges] = useState(false);
  const [collegeFetchError, setCollegeFetchError] = useState(null);
  const [selectedCollege, setSelectedCollege] = useState(null);



  const filteredColleges = collegesList.filter((college) =>
    college.collegeName?.toLowerCase().includes(collegeSearch.toLowerCase())
  );


  const handleSelectCollege = (collegeObj) => {
    updateField("college", collegeObj.collegeName);
    setCollegeSearch(collegeObj.collegeName);
    setSelectedCollege(collegeObj); // ✅ save selected object with ID
    setShowDropdown(false);
  };

  const isRegistered = localStorage.getItem("isRegistered");

  if (isRegistered === "true")
    window.location.href = "/";



  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const response = await apiGet(ENDPOINTS.GET_COLLEGES);
        if (response?.status && Array.isArray(response.data)) {
          setCollegesList(response.data);
        } else {
          console.error("Invalid college data");
        }
      } catch (err) {
        console.error("Failed to fetch colleges:", err);
      }
    };

    fetchColleges();
  }, []);


  const validate = () => {
    let valid = true;

    if (!formData.name?.trim()) {
      setFieldError("name", "Please enter your name");
      valid = false;
    } else {
      clearFieldError("name");
    }

    if (!formData.email) {
      setFieldError("email", "Please enter your email");
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setFieldError("email", "Invalid email format");
      valid = false;
    } else {
      clearFieldError("email");
    }

    if (!formData.college) {
      setFieldError("college", "Please select a college");
      valid = false;
    } else {
      clearFieldError("college");
    }

    if (!formData.program || formData.program === "Select program") {
      setFieldError("program", "Please select a program");
      valid = false;
    } else {
      clearFieldError("program");
    }

    // if (!formData.batchYear || formData.batchYear === "Select year") {
    //   setFieldError("batchYear", "Please select a batch year");
    //   valid = false;
    // } else {
    //   clearFieldError("batchYear");
    // }

    if (!formData.password) {
      setFieldError("password", "Please enter a password");
      valid = false;
    } else if (
      !/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        formData.password
      )
    ) {
      setFieldError(
        "password",
        "Password must be at least 8 characters with 1 uppercase, 1 number, and 1 special character"
      );
      valid = false;
    } else {
      clearFieldError("password");
    }

    if (!formData.confirmPassword) {
      setFieldError("confirmPassword", "Please confirm your password");
      valid = false;
    } else if (formData.password !== formData.confirmPassword) {
      setFieldError("confirmPassword", "Passwords do not match");
      valid = false;
    } else {
      clearFieldError("confirmPassword");
    }

    if (!selectedCollege) {
      setFieldError("college", "Please select a valid college");
      valid = false;
    } else {
      clearFieldError("college");
    }



    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!mobile) {
      alert("Mobile number is missing. Please restart registration.");
      return;
    }

    let mobileWithCountryCode = mobile;
    if (!mobileWithCountryCode.startsWith("+91")) {
      mobileWithCountryCode = "+91" + mobileWithCountryCode;
    }

    const payload = {
      role: userType,
      name: formData.name,
      email: formData.email,
      mobile: mobileWithCountryCode,
      password: formData.password,
      college: selectedCollege?._id, // ✅ send ID instead of name
      program: formData.program,
      year: formData.year,
    };

    try {
      const response = await apiPost(ENDPOINTS.REGISTER_USER, payload);
      if (response.status === true) {
        alert(response.message || "Registration successful!");
        toast.success("Registration successful!");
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
      {/* ✅ Responsive Logo Position */}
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
        {/* Title */}
        <h1 className="text-center text-base sm:text-lg font-bold mb-1">
          Registration
        </h1>
        <p className="text-center text-xs sm:text-sm text-gray-600 mb-4">
          Please  Enter your information
        </p>

        {/* Badge */}
        <div className="flex justify-center mb-4">
          <div className="border border-[#CDA301] rounded-lg p-2 flex flex-col items-center">
            <img
              src={`/Logosection/${userType}.svg`}
              alt={userType}
              className="w-6 h-6 mb-1"
            />
            <span className="text-xs font-medium text-[#CDA301]">
              {userType}
            </span>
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
              value={formData.name || ""}
              onChange={(e) => {
                const value = e.target.value;
                if (/^[a-zA-Z\s]*$/.test(value)) {
                  updateField("name", value);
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
            </label><input
              type="email"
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

          {/* College Search */}

          <div className="sm:col-span-2 relative">
            <label className="block text-xs font-medium text-gray-900 mb-1">
              College
            </label>
            <div className="relative">
              <input
                type="text"
                value={collegeSearch}
                onChange={(e) => {
                  const value = e.target.value;
                  setCollegeSearch(value);          // update input value as user types
                  setShowDropdown(true);            // show dropdown when typing
                  setSelectedCollege(null);         // reset selected college since user is typing
                  updateField("college", "");       // clear selected college ID in form
                }}
                onFocus={() => {
                  setShowDropdown(true);            // show dropdown on focus too
                  if (!collegesList.length) fetchColleges();  // fetch if not loaded yet
                }}
                placeholder="Search or select college"
                className="w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 pr-8"
                autoComplete="off"
              />

              <IoChevronDown
                className="absolute right-2 top-2.5 text-sm text-black cursor-pointer"
                onClick={() => {
                  setShowDropdown(!showDropdown);
                  if (!collegesList.length) fetchColleges();
                }}
              />
            </div>

            {/* Dropdown list: all filtered colleges */}
            {showDropdown && (
              <ul className="absolute left-0 right-0 bg-white border rounded mt-1 max-h-40 overflow-y-auto shadow-md z-10 text-xs">
                {isLoadingColleges ? (
                  <li className="px-3 py-2 text-gray-500">Loading colleges...</li>
                ) : collegeFetchError ? (
                  <li className="px-3 py-2 text-red-500">{collegeFetchError}</li>
                ) : filteredColleges.length > 0 ? (
                  filteredColleges.map((college) => (
                    <li
                      key={college._id}
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => handleSelectCollege(college)}
                    >
                      {college.collegeName}
                    </li>
                  ))
                ) : (
                  <li className="px-3 py-2 text-gray-500">No colleges found</li>
                )}
              </ul>
            )}

            {errors.college && (
              <p className="text-red-500 text-xs mt-1">{errors.college}</p>
            )}
          </div>

          {/* Program */}
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Program
            </label>
            <select
              value={formData.program || ""}
              onChange={(e) => updateField("program", e.target.value)}
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.program ? "border-2 border-red-500" : ""
                }`}
            >
              <option>Select</option>
              <option>LLB Integrated</option>
              <option>LLB</option>
            </select>
            {errors.program && (
              <p className="text-red-500 text-xs mt-1">{errors.program}</p>
            )}
          </div>

          {/* Batch Year
          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Batch
            </label>
            <select
              value={formData.batchYear || ""}

              onChange={(e) => updateField("batchYear", e.target.value)}
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.batchYear ? "border-2 border-red-500" : ""
                }`}
            >
              <option>Select</option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5</option>
            </select>
            {errors.batchYear && (
              <p className="text-red-500 text-xs mt-1">{errors.batchYear}</p>
            )}
          </div> */}

          <div>
            <label className="block text-xs font-medium text-gray-900 mb-1">
              Batch
            </label>
            <select
              value={formData.year || ""}
              onChange={(e) => updateField("year", e.target.value)}
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.batchYear ? "border-2 border-red-500" : ""}`}
            >
              <option value="" selected>Select</option>

              {/* Show batch options based on program */}
              {formData.program === "LLB" ? (
                <>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </>
              ) : formData.program === "LLB Integrated" ? (
                <>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </>
              ) : null}
            </select>

            {errors.batchYear && (
              <p className="text-red-500 text-xs mt-1">{errors.batchYear}</p>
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
              Confirm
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

          {/* Submit */}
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
      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
}










