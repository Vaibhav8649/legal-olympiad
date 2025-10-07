// import React, { useState, useEffect, useRef, useContext } from "react";
// import { useNavigate ,useLocation } from "react-router-dom";
// import { FormContext } from "../../Context/FormContext";
// import { apiPost } from "../../Config/ApiService/ApiService";
// import ENDPOINTS from "../../Config/endpoints";

// export default function VerifyOtp() {
//   const {
//     userType,
//     formData,
//     updateField,
//     errors,
//     setFieldError,
//     clearFieldError,
//   } = useContext(FormContext);

//   const [timer, setTimer] = useState(60);
//   const inputsRef = useRef([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!formData.otp) {
//       updateField("otp", ["", "", "", ""]);
//     }
//   }, [formData.otp, updateField]);

//   useEffect(() => {
//     if (timer > 0) {
//       const interval = setInterval(() => setTimer((t) => t - 1), 1000);
//       return () => clearInterval(interval);
//     }
//   }, [timer]);

//   const handleChange = (value, index) => {
//     if (/^[0-9]?$/.test(value)) {
//       const newOtp = [...(formData.otp || ["", "", "", ""])];
//       newOtp[index] = value;
//       updateField("otp", newOtp);
//       clearFieldError("otp");

//       if (value && index < 3) {
//         inputsRef.current[index + 1]?.focus();
//       } else if (!value && index > 0) {
//         inputsRef.current[index - 1]?.focus();
//       }
//     }
//   };

//   const validateOtp = () => {
//     const otpArray = formData.otp || [];
//     if (otpArray.some((digit) => digit === "")) {
//       setFieldError("otp", "Please enter 4-digit OTP");
//       return false;
//     }
//     return true;
//   };


//   const handleVerify = async (e) => {
//     e.preventDefault();

//     if (!validateOtp()) return;

//     const enteredOtp = (formData.otp || []).join("");
//     const mobileWithCode = formData.mobile.startsWith("+91")
//       ? formData.mobile
//       : "+91" + formData.mobile;

//     try {
//       const res = await apiPost(ENDPOINTS.VERIFY_OTP, {
//         role: userType,
//         mobile: mobileWithCode,
//         otp: enteredOtp,
//       });

//       if (res.status) {
//         localStorage.setItem("token", res.token);

//         if (userType === "Student") {
//           navigate("/dashboard/student");
//         } else if (userType === "Professional") {
//           navigate("/dashboard/Professional");
//         } else if (userType === "College") {
//           navigate("/dashboard/college");
//         } else {
//           alert("Unknown user type");
//         }
//       } else {
//         setFieldError("otp", res.message || "Invalid OTP, please try again");
//       }
//     } catch (error) {
//       setFieldError("otp", "Failed to verify OTP. Please try again.");
//     }
//   };

//   const location = useLocation();
//   const mobile = location.state?.mobile || formData.mobile || "";

//   const handleResendOtp = async () => {
//     const mobileWithCode = mobile.startsWith("+91")
//       ? mobile
//       : "+91" + mobile;
  
      
//     try {
//       const res = await apiPost(ENDPOINTS.LOGIN_OTP, {
//         role: userType,
//         mobile: mobileWithCode,
//       });

//       if (res.status) {
//         updateField("otp", ["", "", "", ""]);
//         setTimer(60);
//         clearFieldError("otp");
//         inputsRef.current[0]?.focus();
//       } else {
//         setFieldError("otp", res.message || "Failed to resend OTP");
//       }
//     } catch (error) {
//       setFieldError("otp", "Failed to resend OTP. Please try again.");
//     }
//   };

//   return (
//     <div
//       className="min-h-screen bg-cover bg-center flex flex-col justify-center items-center relative px-2 sm:px-4 pt-24 sm:pt-16"
//       style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
//     >
//       {/* Logo */}
// <div className="w-full flex justify-center sm:justify-end absolute top-3 px-3 z-20">
//   <img
//     src="/Logosection/OLlogo.png"
//     alt="Logo"
//     className="w-36 sm:w-36 md:w-36 h-auto"
//   />
// </div>

//   <div className="bg-white w-full max-w-xs sm:max-w-xs md:max-w-xs p-3 sm:p-4 md:p-5 rounded-xl shadow-xl text-center mt-2">
//   {/* User Type Badge */}
//   <div className="flex justify-center mb-2 sm:mb-3">
//     <div className="border-2 border-[#CDA301] rounded-lg p-1.5 sm:p-3 flex flex-col items-center">
//       <img
//         src={`/Logosection/${userType}.svg`}
//         alt={userType}
//         className="w-6 h-6 sm:w-7 sm:h-7 mb-1"
//       />
//       <span className="text-[10px] sm:text-xs font-medium text-[#CDA301] capitalize">
//         {userType === "law" ? "Professional" : userType}
//       </span>
//     </div>
//   </div>

//   {/* Title */}
//   <h2 className="text-sm sm:text-base md:text-base font-bold mb-1">
//     OTP Verification
//   </h2>
//   <p className="text-gray-600 text-xs sm:text-sm mb-3">
//     OTP sent to +91 ****{(mobile || "xxxx").slice(-4)}
//   </p>

//   {/* OTP Inputs */}
//   <form onSubmit={handleVerify} className="space-y-4 sm:space-y-5 flex flex-col items-center">
//     <div className="flex justify-center gap-2 sm:gap-3">
//       {(formData.otp || ["", "", "", ""]).map((digit, index) => (
//         <input
//           key={index}
//           type="text"
//           maxLength={1}
//           value={digit}
//           ref={(el) => (inputsRef.current[index] = el)}
//           onChange={(e) => handleChange(e.target.value, index)}
//           className={`w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-lg
//             text-center text-sm sm:text-base font-semibold
//             focus:ring-2 focus:ring-yellow-400 outline-none
//             ${errors.otp ? "border border-red-500" : ""}`}
//           aria-label={`OTP Digit ${index + 1}`}
//         />

          
//       ))}
//     </div>

//     {errors.otp && (
//       <p className="text-red-500 text-xs sm:text-sm -mt-1">{errors.otp}</p>
//     )}

//     <button
//       type="submit"
//      className="mt-2 bg-black text-white h-9 sm:h-10
//                text-xs sm:text-sm
//                rounded-md font-semibold hover:bg-gray-900 transition flex items-center justify-center
//                w-[calc(4*2.5rem+3*0.75rem)] sm:w-[calc(4*2.75rem+3*0.75rem)]
//                disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//       Verify
//     </button>
//   </form>

//   {/* Resend OTP */}
//   <div className="mt-3">
//     {timer > 0 ? (
//       <p className="text-gray-500 text-xs sm:text-sm">
//         Resend OTP in {timer} sec
//       </p>
//     ) : (
//       <button
//         onClick={handleResendOtp}
//         className="text-xs sm:text-sm text-yellow-600 font-semibold hover:underline"
//       >
//         Resend OTP
//       </button>
//     )}
//   </div>
// </div>


//     </div>
//   );
// }
































import { IoArrowBack } from "react-icons/io5";
import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FormContext } from "../../Context/FormContext";

import { apiPost } from "../../Config/ApiService/ApiService";
import ENDPOINTS from "../../Config/Endpoints";

export default function VerifyOtp() {
  const {
    userType,
    formData,
    updateField,
    errors,
    setFieldError,
    clearFieldError,
    setShowPopup,
  } = useContext(FormContext);

  const [timer, setTimer] = useState(60);
  const inputsRef = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!formData.otp) {
      updateField("otp", ["", "", "", ""]);
    }
  }, [formData.otp, updateField]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...(formData.otp || ["", "", "", ""])];
      newOtp[index] = value;
      updateField("otp", newOtp);
      clearFieldError("otp");

      if (value && index < 3) {
        inputsRef.current[index + 1]?.focus();
      } else if (!value && index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    }
  };

  const validateOtp = () => {
    const otpArray = formData.otp || [];
    if (otpArray.some((digit) => digit === "")) {
      setFieldError("otp", "Please enter 4-digit OTP");
      return false;
    }
    return true;
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!validateOtp()) return;

    const enteredOtp = (formData.otp || []).join("");
    const mobileWithCode = formData.mobile.startsWith("+91")
      ? formData.mobile
      : "+91" + formData.mobile;

    try {
      const res = await apiPost(ENDPOINTS.VERIFY_OTP, {
        role: userType,
        mobile: mobileWithCode,
        otp: enteredOtp,
      });

      if (res.status) {
        localStorage.setItem("token", res.token);
       // localStorage.removeItem("isRegistered"); 
        if (userType === "Student") {
          navigate("/dashboard/student");
          setShowPopup(true);
        } else if (userType === "Professional") {
          navigate("/dashboard/Professional");
          setShowPopup(true);
        } else if (userType === "College") {
          navigate("/dashboard/college");
          setShowPopup(true);
        } else {
          alert("Unknown user type");
          
        }
      } else {
        setFieldError("otp", res.message || "Invalid OTP, please try again");
      }
    } catch (error) {
      setFieldError("otp", "Failed to verify OTP. Please try again.");
    }
  };

  const location = useLocation();
  const mobile = location.state?.mobile || formData.mobile || "";

  const handleResendOtp = async () => {
    const mobileWithCode = mobile.startsWith("+91")
      ? mobile
      : "+91" + mobile;

    try {
      const res = await apiPost(ENDPOINTS.LOGIN_OTP, {
        role: userType,
        mobile: mobileWithCode,
      });

      if (res.status) {
        updateField("otp", ["", "", "", ""]);
        setTimer(60);
        clearFieldError("otp");
        inputsRef.current[0]?.focus();
      } else {
        setFieldError("otp", res.message || "Failed to resend OTP");
      }
    } catch (error) {
      setFieldError("otp", "Failed to resend OTP. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col justify-center items-center relative px-2 sm:px-4 pt-24 sm:pt-16"
      style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
    >
      {/* Logo */}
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
          <IoArrowBack className="text-2xl sm:text-2xl top-3 mt-5 mr-1" />
         
        </button>
      </div>








      <div className="bg-white w-full max-w-xs sm:max-w-xs md:max-w-xs p-3 sm:p-4 md:p-5 rounded-xl shadow-xl text-center mt-2">
        {/* User Type Badge */}
        <div className="flex justify-center mb-2 sm:mb-3">
          <div className="border-2 border-[#CDA301] rounded-lg p-1.5 sm:p-3 flex flex-col items-center">
            <img
              src={`/Logosection/${userType}.svg`}
              alt={userType}
              className="w-6 h-6 sm:w-7 sm:h-7 mb-1"
            />
            <span className="text-[10px] sm:text-xs font-medium text-[#CDA301] capitalize">
              {userType === "law" ? "Professional" : userType}
            </span>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-sm sm:text-base md:text-base font-bold mb-1">
          OTP Verification
        </h2>
        <p className="text-gray-600 text-xs sm:text-sm mb-3">
          OTP sent to +91 ****{(mobile || "xxxx").slice(-4)}
        </p>

        {/* OTP Inputs */}
        <form
          onSubmit={handleVerify}
          className="space-y-4 sm:space-y-5 flex flex-col items-center"
        >
          <div className="flex justify-center gap-2 sm:gap-3">
            {(formData.otp || ["", "", "", ""]).map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                value={digit}
                ref={(el) => (inputsRef.current[index] = el)}
                onChange={(e) => handleChange(e.target.value, index)}
                className={`w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-lg
                  text-center text-sm sm:text-base font-semibold
                  focus:ring-2 focus:ring-yellow-400 outline-none
                  ${errors.otp ? "border border-red-500" : ""}`}
                aria-label={`OTP Digit ${index + 1}`}
                disabled={timer === 0} // ✅ Disable input if timer is 0
              />
            ))}
          </div>

          {errors.otp && (
            <p className="text-red-500 text-xs sm:text-sm -mt-1">
              {errors.otp}
            </p>
          )}

          <button
            type="submit"
            disabled={timer === 0} // ✅ Disable button if timer is 0
            className="mt-2 bg-black text-white h-9 sm:h-10
              text-xs sm:text-sm
              rounded-md font-semibold hover:bg-gray-900 transition flex items-center justify-center
              w-[calc(4*2.5rem+3*0.75rem)] sm:w-[calc(4*2.75rem+3*0.75rem)]
              disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Verify
          </button>
        </form>

        {/* Resend OTP */}
        <div className="mt-3">
          {timer > 0 ? (
            <p className="text-gray-500 text-xs sm:text-sm">
              Resend OTP in {timer} sec
            </p>
          ) : (
            <button
              onClick={handleResendOtp}
              className="text-xs sm:text-sm text-yellow-600 font-semibold hover:underline"
            >
              Resend OTP
            </button>
          )}
        </div>

        {/* Optional Expired Message */}
        {/* 
        {timer === 0 && (
          <p className="text-red-500 text-xs sm:text-sm mt-1">
            OTP expired. Please resend OTP.
          </p>
        )} 
        */}
      </div>
    </div>
  );
}
