
import React, { useContext, useState, useEffect } from "react";
import { FormContext } from "../../../../Context/FormContext";
import { apiGet, apiPost } from "../../../../Config/ApiService/ApiService";
import ENDPOINTS from "../../../../Config/Endpoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { IoArrowBack } from 'react-icons/io5';
import { useNavigate } from "react-router-dom";
import { IoMdContact } from "react-icons/io";

export default function StudentProfileForm() {
const navigate = useNavigate();

  const { formData, updateField, errors, resetForm, userType } = useContext(FormContext);

  const [collegeName, setCollegeName] = useState("");
  const [originalName, setOriginalName] = useState(""); // for display
  const [submitting, setSubmitting] = useState(false);
  const [profileFile, setProfileFile] = useState(null); // for file upload

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const profileRes = await apiGet(ENDPOINTS.STUDENT_PROFILE, token);
        const data = profileRes?.student;

        if (data) {
          setOriginalName(data.name || "");
          updateField("name", data.name || "");
          updateField("email", data.email || "");
          updateField("program", data.program || "");
          updateField("year", data.year || "");
          setCollegeName(data.collegeName || "");
        }
      } catch (err) {
        toast.error("Failed to fetch profile data");
        console.error("Error fetching student profile:", err);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name) {
      toast.error("Name is required");
      return;
    }
    if (!formData.email) {
      toast.error("Email is required");
      return;
    }

    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      let formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("program", formData.program);
      formDataToSend.append("year", formData.year);
      if (profileFile) {
        formDataToSend.append("profileImage", profileFile);
      }

      await apiPost(ENDPOINTS.STUDENT_PROFILE + "/update", formDataToSend, token, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Profile updated!");
      setOriginalName(formData.name);
    } catch (error) {
      toast.error("Update failed!");
      console.error("Update error:", error);
    }

    setSubmitting(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setProfileFile(file);
  };

  return (
    <div className="min-h-screen bg-repeat-y bg-amber-100 flex items-center justify-center">
      <button
              onClick={() => navigate(-1)}
              className="absolute top-20 left-4 text-gray-600 hover:text-gray-900 transition"
              aria-label="Go back"
            >
              <IoArrowBack size={24} />
            </button>
      <div className="max-w-lg mb-10 w-lg mx-5  mt-15  bg-white p-6 sm:p-8 rounded-lg shadow-md relative">
        <h2 className="text-xl sm:text-2xl font-bold mb-6">Edit Profile</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image + Name */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-4 mb-6">
            {/* <img
              src="/Logosection/profile.png"
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            /> */}
             <IoMdContact size={70}/>
            <div className="mt-4 sm:mt-0 text-center sm:text-left">
              <p className="font-semibold text-lg">{originalName || "Your Name"}</p>
              <p className="text-sm text-gray-500">{userType}</p>

              {/* Upload button */}
              <div className="mt-2">
                <label className="text-xs cursor-pointer text-blue-900 font-semibold  rounded ">
                  Upload Profile
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                {profileFile && (
                  <p className="text-xs text-gray-600 mt-1">{profileFile.name}</p>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Name (Editable) */}
            <div>
              <label className="block text-gray-700 font-medium text-sm">Name</label>
              <input
                type="text"
                value={formData.name || ""}
                onChange={(e) => updateField("name", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>

            {/* Email (Editable) */}
            <div>
              <label className="block text-gray-700 font-medium text-sm">Email</label>
              <input
                type="email"
                value={formData.email || ""}
                onChange={(e) => updateField("email", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>

            {/* College (Readonly) */}
            <div>
              <label className="block text-gray-700 font-medium text-sm">College</label>
              <input
                type="text"
                value={collegeName || ""}
                readOnly
                className="w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 cursor-not-allowed"
              />
            </div>

            {/* Program (Readonly) */}
            <div>
              <label className="block text-gray-700 font-medium text-sm">Program</label>
              <input
                type="text"
                value={formData.program || ""}
                readOnly
                className="w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 cursor-not-allowed"
              />
            </div>

            {/* Year (Readonly) */}
            <div>
              <label className="block text-gray-700 font-medium text-sm">Year</label>
              <input
                type="text"
                value={formData.year || ""}
                readOnly
                className="w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row justify-end sm:space-x-4 space-y-3 sm:space-y-0">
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

        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  );
}

