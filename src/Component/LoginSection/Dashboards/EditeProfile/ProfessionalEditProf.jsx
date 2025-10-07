import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import { toast } from "react-toastify";
import { FormContext } from "../../../../Context/FormContext";
import { apiGet } from "../../../../Config/ApiService/ApiService";
import ENDPOINTS from "../../../../Config/Endpoints";

export default function ProfessionalEditProf() {
  const navigate = useNavigate();

  const { formData, updateField, errors, resetForm,userType } = useContext(FormContext);
  const [submitting, setSubmitting] = useState(false);
  //const [userType, setUserType] = useState("professional"); // or get from context/props if dynamic

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const profileRes = await apiGet(ENDPOINTS.PROFESSIONAL_PROFILE, token);
        const data = profileRes?.professional;

        if (data) {
          updateField("name", data.name || "");
          updateField("email", data.email || "");
          updateField("organization", data.organization || "");
          updateField("state", data.state || "");
          updateField("area", data.area || "");
        }
      } catch (err) {
        console.error("Error fetching professional profile:", err);
        toast.error("Failed to load profile data.");
      }
    };
    fetchProfile();
  }, [updateField]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate submission delay - replace with actual API call here
    setTimeout(() => {
      console.log("Submitted:", formData);
      toast.success("Profile updated!");
      setSubmitting(false);
    }, 1500);
  };

  // Helper to validate inputs that only allow letters and spaces
  const handleTextInputChange = (field, value) => {
    if (/^[a-zA-Z\s]*$/.test(value)) {
      updateField(field, value);
    } else {
      toast.error("Only letters and spaces are allowed");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-amber-50 relative px-3 flex justify-center"
      
    >
      

      {/* 🔙 Back Button */}
      <div className="absolute top-3 left-3 sm:left-5 z-20">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-black text-sm sm:text-base font-medium hover:text-gray-700"
        >
          <IoArrowBack className="text-2xl sm:text-2xl mt-1 mr-1" />
          Back
        </button>
      </div>

      {/* Form Container */}
      <div className="bg-white w-full max-w-sm sm:max-w-md p-4 sm:p-5 rounded-xl shadow-md mt-20 mb-50">
        {/* Heading */}
        <h1 className="text-center text-base sm:text-lg font-bold mb-1">
          Edit Profile
        </h1>
        

       <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-4 mb-6">
            <img
              src="/Logosection/profile.png"
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div className="mt-4 sm:mt-0 text-center sm:text-left">
              <p className="font-semibold text-lg">{formData.name || "Your Name"}</p>
              <p className="text-sm text-gray-500">{userType}</p>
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
              onChange={(e) => handleTextInputChange("name", e.target.value)}
              placeholder="Name"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.name ? "border-2 border-red-500" : ""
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
              value={formData.email || ""}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="Email"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.email ? "border-2 border-red-500" : ""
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
              onChange={(e) =>
                handleTextInputChange("organization", e.target.value)
              }
              placeholder="Organization"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.organization ? "border-2 border-red-500" : ""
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
              onChange={(e) => handleTextInputChange("state", e.target.value)}
              placeholder="State"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.state ? "border-2 border-red-500" : ""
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
              onChange={(e) => handleTextInputChange("area", e.target.value)}
              placeholder="Area of Practice"
              className={`w-full text-xs px-3 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                errors.area ? "border-2 border-red-500" : ""
              }`}
            />
            {errors.area && (
              <p className="text-red-500 text-xs mt-1">{errors.area}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="sm:col-span-2 flex justify-end space-x-4 mt-4">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 border rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
