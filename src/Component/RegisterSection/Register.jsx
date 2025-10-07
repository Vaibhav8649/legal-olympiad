import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FormContext } from "../../Context/FormContext";
import { apiPost } from "../../Config/ApiService/ApiService";
import ENDPOINTS from "../../Config/Endpoints";
import { IoArrowBack } from "react-icons/io5";

export default function Register() {
  const {
    userType,
    setUserType,
    formData,
    updateField,
    errors,
    setFieldError,
    clearFieldError,
  } = useContext(FormContext);

  const navigate = useNavigate();
  const mobile = formData.mobile || "";
  const isMobileValid = /^[6-9]\d{9}$/.test(mobile);

  const handleGetOtp = async () => {
    if (!isMobileValid) {
      setFieldError("mobile", "Enter a valid 10-digit mobile number");
      return;
    }

    clearFieldError("mobile");

    const fullMobile = mobile.startsWith("+91") ? mobile : `+91${mobile}`;

    try {
      const res = await apiPost(ENDPOINTS.REGISTER_OTP, {
        role: userType,
        mobile: fullMobile,
      });

      if (res.message === "OTP send successfully") {
        console.log("OTP sent:", res.otp);
        updateField("otp", ["", "", "", ""]);
        navigate("/regiotp", { state: { mobile: fullMobile, userType } });
      } else {
        setFieldError("mobile", res.message || "Failed to send OTP");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      setFieldError("mobile", "user already exists, please login");
    }
  };

  const userTypes = [
    {
      key: "Student",
      label: "Student",
      icon: userType === "Student"
        ? <img src="/Logosection/Student.svg" alt="Student" />
        : <img src="/Logosection/ph_student.svg" alt="Student" />,
    },
    {
      key: "Professional",
      label: "Professional",
      icon: userType === "Professional"
        ? <img src="/Logosection/Professional.svg" alt="Professional" />
        : <img src="/Logosection/hugeicons_mentor.svg" alt="Professional" />,
    },
    {
      key: "College",
      label: "College",
      icon: userType === "College"
        ? <img src="/Logosection/College.svg" alt="College" />
        : <img src="/Logosection/clg.svg" alt="College" />,
    },
  ];

  return (
    <div
      className="min-h-screen bg-cover bg-center relative px-3 flex justify-center items-center pt-24 sm:pt-16"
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
      {/* <div className="absolute top-3 left-3 sm:left-5 z-20">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-black text-sm sm:text-base font-medium hover:text-gray-700"
        >
          <IoArrowBack disabled className="text-2xl sm:text-2xl top-3 mt-5 mr-1" />

        </button>
      </div> */}


      {/* ✅ Register Card - like Login size */}
      <div className="w-full max-w-sm sm:max-w-sm md:max-w-sm bg-white px-5 py-6 rounded-xl shadow-lg backdrop-blur-sm bg-opacity-90 z-10">
        <h2 className="text-center text-lg sm:text-xl font-bold mb-6">Sign Up</h2>

        {/* User Type Switch */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {userTypes.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => setUserType(key)}
              className={`flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-lg text-xs transition-all duration-200 border
              ${userType === key
                  ? "border-[#CDA301] text-[#CDA301] bg-white"
                  : "border-transparent bg-gray-100 hover:bg-gray-200 text-gray-600"
                }`}
            >
              <div className="w-6 h-6">
                {icon}
              </div>
              <span className="text-[11px] sm:text-xs font-medium text-center">
                {label}
              </span>
            </button>
          ))}
        </div>

        {/* Mobile Input */}
        <div className="mb-4">
          <label
            htmlFor="mobile"
            className="block text-sm font-medium mb-1"
            autoComplete="off"
          >
            Mobile Number
          </label>
          <input
            type="tel"
            id="mobile"
            value={mobile}
            onChange={(e) => {
              const sanitized = e.target.value.replace(/\D/g, "");
              updateField("mobile", sanitized);
              if (errors.mobile) clearFieldError("mobile");
            }}
            maxLength={10}
            placeholder="Enter mobile number here"
            className={`w-full px-4 py-2 rounded-lg bg-gray-100 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${errors.mobile ? "border-2 border-red-500" : ""
              }`}
          />
          {errors.mobile && (
            <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
          )}
        </div>

        {/* Get OTP Button */}
        <button
          onClick={handleGetOtp}
          disabled={!isMobileValid}
          className={`w-full rounded-lg py-2 font-semibold text-sm transition ${isMobileValid
              ? "bg-black text-white hover:bg-gray-900 cursor-pointer"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
        >
          Get OTP
        </button>

        {/* Log In Link */}
        <p className="text-center text-xs text-gray-600 mt-4">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/")}
            className="text-blue-500 hover:underline font-semibold"
          >
            Log In
          </button>
        </p>

        {/* Divider */}
        <div className="flex items-center my-4">
          <div className="flex-grow border-t border-gray-300" />
          <span className="px-2 text-black font-semibold text-[11px]">Or</span>
          <div className="flex-grow border-t border-gray-300" />
        </div>

        {/* Social Login */}
        <div className="flex justify-center gap-5">
          <button className="p-1">
            <img
              src="/Logosection/google.png"
              alt="Google"
              className="w-5"
            />
          </button>
          <button className="p-1">
            <img
              src="/Logosection/instagram.png"
              alt="Instagram"
              className="w-5"
            />
          </button>
        </div>
      </div>
    </div>
  );
}