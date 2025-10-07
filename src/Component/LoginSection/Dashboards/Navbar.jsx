import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { apiGet } from "../../../Config/ApiService/ApiService";
import ENDPOINTS from "../../../Config/Endpoints";
import { FormContext } from "../../../Context/FormContext";
import { IoMdContact } from "react-icons/io";


export default function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  const {  userType,
        setUserType,setFormData} = useContext(FormContext);

  useEffect(() => {
    if (userType && userType !== "Admin") {
      // Sirf non-admin users ke liye profile fetch karenge
      const token = localStorage.getItem("token");
      if (!token) {
        setProfile(null);
        return;
      }
      apiGet(ENDPOINTS.USER_PROFILE, token)
        .then((res) => setProfile(res))
        .catch((err) => {
          console.error("Error fetching profile:", err);
          setProfile(null);
        });
    } else {
      // Admin ke liye profile null ya empty kar do
      setProfile(null);
    }
  }, [userType]);

  const handleHome = () => {
    if (userType === "Admin") {
      navigate("/admin/dashboard");
    } else if (profile?.user?.type === "Student") {
      navigate("/dashboard/student");
    } else if (profile?.user?.type === "Professional") {
      navigate("/dashboard/professional");
    } else if (profile?.user?.type === "College") {
      navigate("/dashboard/college");
    } else {
      navigate("/");
    }
    setShowDropdown(false);
  };

  const handleSignOut = () => {
    if (userType === "Admin") {
      localStorage.removeItem("adminToken");
    } else {
      localStorage.removeItem("token");
    }
    setProfile(null);
    setUserType("Student");
    setFormData("");
    navigate("/");

  };

  return (
    <header className="flex justify-between items-center px-2 shadow-md bg-gray-100">
      <div className="flex items-center" onClick={handleHome} style={{ cursor: "pointer" }}>
        <img src="/Logosection/OLlogo.png" alt="Logo" className="h-15 w-auto" />
      </div>

      <nav className="flex items-center text-indigo-500 space-x-6">
        <button
          onClick={() => navigate("/whylegalo")}
          className="hover:text-yellow-600 focus:outline-none"
        >
          Why LegalO?
        </button>

        <div className="relative">
          <div
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <span className="text-gray-700">
              {userType === "Admin" ? "Admin" : profile?.user?.name || "Loading..."}
            </span>
            {/* <img
              src="/Logosection/profile.png"
              alt="profile"
              className="h-8 w-8 rounded-full"
            /> */}
            <IoMdContact size={30}/>
          </div>

        {showDropdown && (
  <div className="absolute right-0 mt-2 w-60 bg-white rounded-lg shadow-lg z-50 py-3 px-4 text-left">
    <div className="flex items-center space-x-3 mb-3">
      {/* <img
        src="/Logosection/profile.png"
        alt="profile"
        className="h-10 w-10 rounded-full"
      /> */}
      <IoMdContact size={30}/>
      <div>
        <p className="font-semibold text-gray-800">
          {userType === "Admin" ? "Admin" : profile?.user?.name || "Loading..."}
        </p>
      </div>
    </div>

    <hr className="my-2" />

   {userType !== "Admin" && (
  <button
    onClick={() => {
      navigate("/edit-profile", {
        state: { userType: profile?.user?.type },
      });
      setShowDropdown(false);
    }}
    className="block w-full text-left py-1 text-gray-700 hover:text-yellow-600"
  >
    Edit Profile
  </button>
)}


    <a
      href="#"
      className="block py-1 text-gray-700 hover:text-yellow-600"
    >
      Dashboard
    </a>
    <a
      href="#"
      className="block py-1 text-gray-700 hover:text-yellow-600"
    >
      Settings
    </a>

    <button
      onClick={handleSignOut}
      className="w-full bg-black text-white py-1 mt-3 rounded hover:bg-gray-800"
    >
      Sign Out
    </button>
  </div>
)}

        </div>
      </nav>
    </header>
  );
}
