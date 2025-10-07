import "../../../src/index.css";
import React, { useContext, useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { FormContext } from "../../Context/FormContext";
import LoginWithEmail from "./LoginWithEmail";
import LoginWithMobile from "./LoginWithMobile";

function Login() {
  const { userType, setUserType } = useContext(FormContext);
  const [loginMethod, setLoginMethod] = useState("email");
  const navigate = useNavigate();

  const userTypes = [
    {
      key: "Student",
      label: "Student",
      icons: {
        active: "/Logosection/Student.svg",
        inactive: "/Logosection/ph_student.svg",
      },
    },
    {
      key: "Professional",
      label: "Professional",
      icons: {
        active: "/Logosection/Professional.svg",
        inactive: "/Logosection/hugeicons_mentor.svg",
      },
    },
    {
      key: "College",
      label: "College",
      icons: {
        active: "/Logosection/College.svg",
        inactive: "/Logosection/clg.svg",
      },
    },
  ];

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

    
      {/* Login Card */}
      <div className="w-full max-w-xs sm:max-w-sm md:max-w-sm  bg-white  mt-30 mb-40 px-5 py-6 rounded-xl shadow-lg backdrop-blur-sm bg-opacity-90 z-10">
        {/* User Type Switch */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {userTypes.map(({ key, label, icons }) => (
            <button
              key={key}
              onClick={() => setUserType(key)}
              className={`flex flex-col items-center justify-center gap-2 py-3 px-1 rounded-lg text-xs sm:text-sm transition-all duration-200 border
                ${userType === key
                  ? "border-[#CDA301] text-[#CDA301] bg-white"
                  : "border-transparent bg-gray-100 hover:bg-gray-200 text-gray-600"
                }`}
            >
              <div className="w-6 h-6 sm:w-7 sm:h-7">
                <img
                  src={userType === key ? icons.active : icons.inactive}
                  alt={label}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-[11px] sm:text-xs font-medium text-center">
                {label}
              </span>
            </button>
          ))}
        </div>

        {/* Login Method Toggle */}
        <div className="flex bg-gray-100 h-[40px] rounded-lg mb-3">
          {["email", "mobile"].map((method) => (
            <button
              key={method}
              onClick={() => setLoginMethod(method)}
              className={`flex-1 text-[11px] sm:text-xs font-semibold transition-all duration-200
                ${loginMethod === method
                  ? "bg-white text-[#CDA301] m-1 rounded-lg shadow-lg "
                  : "text-gray-600"
                }`}
            >
              {method === "mobile" ? "Mobile" : "Email"}
            </button>
          ))}
        </div>

        {/* Heading */}
        <h2 className="text-base sm:text-lg font-bold text-center mb-3">
          Login
        </h2>

        {/* Render Forms */}
        <div className="mb-3">
          {loginMethod === "email" ? <LoginWithEmail /> : <LoginWithMobile />}
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-xs text-gray-600">
          Don’t have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            className="text-blue-500 hover:underline font-semibold"
          >
            Sign Up
          </button>
        </p>



        {/* Divider */}
        <div className="flex items-center my-3">
          <div className="flex-grow border-t border-gray-300" />
          <span className="px-1 text-black font-semibold text-[11px]">Or</span>
          <div className="flex-grow border-t border-gray-300" />
        </div>

        {/* Social Login Buttons */}
        <div className="flex justify-center gap-5">
          <button className="p-1">
            <img
              src="/Logosection/google.png"
              alt="Google Login"
              className="w-5"
            />
          </button>
          <button className="p-1">
            <img
              src="/Logosection/instagram.png"
              alt="Instagram Login"
              className="w-5"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
