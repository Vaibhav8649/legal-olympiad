// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import ENDPOINTS from "../../Config/endpoints";
// import { apiPost } from "../../Config/ApiService/ApiService";

// export default function RegiOtp() {
//   const [otp, setOtp] = useState(["", "", "", ""]);
//   const [timer, setTimer] = useState(60);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showPopup, setShowPopup] = useState(false);
//   const inputsRef = useRef([]);
//   const navigate = useNavigate();

//   const location = useLocation();
//   const { mobile, userType } = location.state || {};

//   useEffect(() => {
//     if (timer > 0) {
//       const interval = setInterval(() => setTimer((t) => t - 1), 1000);
//       return () => clearInterval(interval);
//     }
//   }, [timer]);

//   const formatMobile = (raw) => {
//     let sanitized = raw.replace(/\D/g, "");
//     if (sanitized.startsWith("91")) {
//       sanitized = sanitized.slice(2);
//     }
//     return `+91${sanitized}`;
//   };

//   const handleChange = (value, index) => {
//     if (/^[0-9]?$/.test(value)) {
//       const newOtp = [...otp];
//       newOtp[index] = value;
//       setOtp(newOtp);
//       setError("");
//       if (value && index < 3) {
//         inputsRef.current[index + 1]?.focus();
//       }
//     }
//   };

//   const handleVerify = async (e) => {
//     e.preventDefault();
//     const enteredOtp = otp.join("");

//     if (enteredOtp.length !== 4) {
//       setError("Invalid OTP");
//       setShowPopup(true);
//       return;
//     }

//     setLoading(true);
//     setError("");

//     try {
//       const payload = {
//         role: userType,
//         mobile: formatMobile(mobile),
//         otp: enteredOtp,
//       };

//       const response = await apiPost(ENDPOINTS.REGI_VERIFY_OTP, payload);

//       if (response.status === true) {
//         if (userType === "Student") {
//           navigate("/registration/student", { state: { mobile } });
//         } else if (userType === "Professional") {
//           navigate("/registration/professional", { state: { mobile } });
//         } else if (userType === "College") {
//           navigate("/registration/college", { state: { mobile } });
//         } else {
//           alert("Unknown user type");
//         }
//       } else {
//         setError("Invalid OTP");
//         setShowPopup(true);
//       }
//     } catch (err) {
//       setError("Invalid OTP");
//       setShowPopup(true);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResendOtp = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const payload = {
//         role: userType,
//         mobile: formatMobile(mobile),
//       };

//       const response = await apiPost(ENDPOINTS.REGISTER_OTP, payload);

//       if (response.status === true) {
//         setTimer(60);
//         setOtp(["", "", "", ""]);
//       } else {
//         setError("Invalid OTP");
//         setShowPopup(true);
//       }
//     } catch (err) {
//       setError("Invalid OTP");
//       setShowPopup(true);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       className={`min-h-screen bg-cover bg-center relative px-3 flex justify-center items-center ${showPopup ? "backdrop-blur-sm" : ""
//         }`}
//       style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
//     >
//       {/* ✅ Logo */}
//       <div className="w-full flex justify-center sm:justify-end absolute top-3 px-3 z-20">
//         <img
//           src="/Logosection/OLlogo.png"
//           alt="Logo"
//           className="w-36 sm:w-36 md:w-36 h-auto"
//         />
//       </div>

//       {/* ✅ OTP Card */}
//       <div className="bg-white w-md max-w-xs my-10 p-5 sm:p-6 rounded-xl shadow-lg text-center z-10 backdrop-blur-sm bg-opacity-90">
//         {/* User Type Icon */}
//         <div className="flex justify-center mb-2 sm:mb-3">
//           <div className="border-2 border-[#CDA301] rounded-lg p-1.5 sm:p-3 flex flex-col items-center">
//             <img
//               src={`/Logosection/${userType}.svg`}
//               alt={userType}
//               className="w-6 h-6 sm:w-7 sm:h-7 mb-1"
//             />
//             <span className="text-[10px] sm:text-xs font-medium text-[#CDA301] capitalize">
//               {userType}
//             </span>
//           </div>
//         </div>

//         {/* Title */}
//         <h2 className="text-sm sm:text-base md:text-base font-bold mb-1">
//           OTP Verification
//         </h2>
//         <p className="text-gray-600 text-xs sm:text-sm mb-3">
//           OTP code sent to +91 ****{mobile?.slice(-4) || "xxxx"}
//         </p>

//         {/* OTP Inputs */}
//         <form
//           onSubmit={handleVerify}
//           className="space-y-4 sm:space-y-5 flex flex-col items-center"
//         >
//           <div className="flex justify-center gap-2 sm:gap-3">
//             {otp.map((digit, index) => (
//               <input
//                 key={index}
//                 type="text"
//                 maxLength={1}
//                 value={digit}
//                 ref={(el) => (inputsRef.current[index] = el)}
//                 onChange={(e) => handleChange(e.target.value, index)}
//                 className={`w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-lg
//           text-center text-sm sm:text-base font-semibold
//           focus:ring-2 focus:ring-yellow-400 outline-none
//           ${error ? "border border-red-500" : ""}`}
//                 disabled={loading}
//                 aria-label={`OTP Digit ${index + 1}`}
//               />
//             ))}
//           </div>

//           {/* Verify Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="mt-2 bg-black text-white h-9 sm:h-9
//                text-xs sm:text-sm
//                rounded-md font-semibold hover:bg-gray-900 transition flex items-center justify-center
//                w-[calc(4*2.5rem+3*0.75rem)] sm:w-[calc(4*2.75rem+3*0.75rem)]
//                disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? "Verifying..." : "Verify"}
//           </button>
//           {/* Error Message */}
//           {error && (
//             <p className="text-red-500 text-xs sm:text-sm -mt-1">{error}</p>
//           )}

//         </form>

//         {/* Resend OTP */}
//         <div className="mt-3">
//           {timer > 0 ? (
//             <p className="text-gray-500 text-xs sm:text-sm">
//               You can resend OTP in {timer} sec
//             </p>
//           ) : (
//             <button
//               onClick={handleResendOtp}
//               disabled={loading}
//               className="text-xs sm:text-sm text-yellow-600 font-semibold hover:underline"
//             >
//               {loading ? "Resending..." : "Resend OTP"}
//             </button>
//           )}
//         </div>
//       </div>

     
//     </div>
//   );
// }
























import { IoArrowBack } from "react-icons/io5";
import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ENDPOINTS from "../../Config/endpoints";
import { apiPost } from "../../Config/ApiService/ApiService";

export default function RegiOtp() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const inputsRef = useRef([]);
  const navigate = useNavigate();

  const location = useLocation();
  const { mobile, userType } = location.state || {};

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const formatMobile = (raw) => {
    let sanitized = raw.replace(/\D/g, "");
    if (sanitized.startsWith("91")) {
      sanitized = sanitized.slice(2);
    }
    return `+91${sanitized}`;
  };

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      setError("");
      if (value && index < 3) {
        inputsRef.current[index + 1]?.focus();
      }
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const enteredOtp = otp.join("");

    if (enteredOtp.length !== 4) {
      setError("Invalid OTP");
      setShowPopup(true);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        role: userType,
        mobile: formatMobile(mobile),
        otp: enteredOtp,
      };

      const response = await apiPost(ENDPOINTS.REGI_VERIFY_OTP, payload);

      if (response.status === true) {
        if (userType === "Student") {
          localStorage.removeItem("isRegistered");
          navigate("/registration/student", { state: { mobile } });
        } else if (userType === "Professional") {
          localStorage.removeItem("isRegistered");
          navigate("/registration/professional", { state: { mobile } });
        } else if (userType === "College") {
          localStorage.removeItem("isRegistered");
          navigate("/registration/college", { state: { mobile } });
        } else {
          alert("Unknown user type");
        }
      } else {
        setError("Invalid OTP");
        setShowPopup(true);
      }
    } catch (err) {
      setError("Invalid OTP");
      setShowPopup(true);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    setError("");
    try {
      const payload = {
        role: userType,
        mobile: formatMobile(mobile),
      };

      const response = await apiPost(ENDPOINTS.REGISTER_OTP, payload);

      if (response.status === true) {
        setTimer(60);
        setOtp(["", "", "", ""]);
      } else {
        setError("Invalid OTP");
        setShowPopup(true);
      }
    } catch (err) {
      setError("Invalid OTP");
      setShowPopup(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen bg-cover bg-center relative px-3 flex justify-center items-center ${showPopup ? "backdrop-blur-sm" : ""
        }`}
      style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
    >
      {/* ✅ Logo */}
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

      {/* ✅ OTP Card */}
      <div className="bg-white w-md max-w-xs my-10 p-5 sm:p-6 rounded-xl shadow-lg text-center z-10 backdrop-blur-sm bg-opacity-90">
        {/* User Type Icon */}
        <div className="flex justify-center mb-2 sm:mb-3">
          <div className="border-2 border-[#CDA301] rounded-lg p-1.5 sm:p-3 flex flex-col items-center">
            <img
              src={`/Logosection/${userType}.svg`}
              alt={userType}
              className="w-6 h-6 sm:w-7 sm:h-7 mb-1"
            />
            <span className="text-[10px] sm:text-xs font-medium text-[#CDA301] capitalize">
              {userType}
            </span>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-sm sm:text-base md:text-base font-bold mb-1">
          OTP Verification
        </h2>
        <p className="text-gray-600 text-xs sm:text-sm mb-3">
          OTP code sent to +91 ****{mobile?.slice(-4) || "xxxx"}
        </p>

        {/* OTP Inputs */}
        <form
          onSubmit={handleVerify}
          className="space-y-4 sm:space-y-5 flex flex-col items-center"
        >
          <div className="flex justify-center gap-2 sm:gap-3">
            {otp.map((digit, index) => (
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
                  ${error ? "border border-red-500" : ""}`}
                disabled={loading || timer === 0} // ✅ Disable when timer is 0
                aria-label={`OTP Digit ${index + 1}`}
              />
            ))}
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            disabled={loading || timer === 0} // ✅ Disable when timer is 0
            className="mt-2 bg-black text-white h-9 sm:h-9
               text-xs sm:text-sm
               rounded-md font-semibold hover:bg-gray-900 transition flex items-center justify-center
               w-[calc(4*2.5rem+3*0.75rem)] sm:w-[calc(4*2.75rem+3*0.75rem)]
               disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Verifying..." : "Verify"}
          </button>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-xs sm:text-sm -mt-1">{error}</p>
          )}
          {/* Timer expired message */}
          {timer === 0 && (
            <p className="text-red-500 text-xs sm:text-sm">
              OTP expired. Please resend OTP.
            </p>
          )}
        </form>

        {/* Resend OTP */}
        <div className="mt-3">
          {timer > 0 ? (
            <p className="text-gray-500 text-xs sm:text-sm">
              You can resend OTP in {timer} sec
            </p>
          ) : (
            <button
              onClick={handleResendOtp}
              disabled={loading}
              className="text-xs sm:text-sm text-yellow-600 font-semibold hover:underline"
            >
              {loading ? "Resending..." : "Resend OTP"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
