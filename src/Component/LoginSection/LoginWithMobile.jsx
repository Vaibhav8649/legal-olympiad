import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FormContext } from "../../Context/FormContext";
import { apiPost } from "../../Config/ApiService/ApiService";
import ENDPOINTS from "../../Config/Endpoints";

function LoginWithMobile() {
  const {
    userType,
    formData,
    updateField,
    errors,
    setFieldError,
    clearFieldError,
  } = useContext(FormContext);

  const navigate = useNavigate();
  const mobile = formData.mobile || "";

  useEffect(() => {
    const currentError = errors.mobile;

    if (mobile === "") {
      if (currentError) clearFieldError("mobile");
    } else if (!/^[0-9]{10}$/.test(mobile)) {
      if (currentError !== "Mobile number must be 10 digits") {
        setFieldError("mobile", "Mobile number must be 10 digits");
      }
    } else {
      if (currentError) clearFieldError("mobile");
    }
  }, [mobile, errors.mobile, setFieldError, clearFieldError]);

  const handleGetOtp = async () => {
    if (errors.mobile || mobile.length !== 10) return;

    try {
      const payload = {
        role: userType,
        mobile: `+91${mobile}`,
      };

      // Call API POST directly here
      const res = await apiPost(ENDPOINTS.LOGIN_OTP, payload);

      if (res.status) {
        navigate("/otp", {
          state: {
            mobile: payload.mobile,
            userType,
            otp: res.otp, // optional for dev/testing
          },
        });
      } else {
        alert("Failed to send OTP: " + res.message);
      }
    } catch (error) {
      alert("Mobile Not Found Please Register First");
    }
  };

  return (
    <div>
      <label className="text-xs sm:text-sm font-semibold block mb-1 text-gray-800" autoComplete="off">
        Mobile Number
      </label>

      <input
        type="tel"
        placeholder="Enter mobile number"
        value={mobile}
        onChange={(e) =>
          updateField("mobile", e.target.value.replace(/\D/g, ""))
        }
        maxLength={10}
        className={`w-full px-2 py-2 rounded-md bg-gray-100
          text-xs sm:text-sm
          text-gray-700 placeholder-gray-400 mb-1
          focus:outline-none focus:ring-2 focus:ring-yellow-500
          transition
        `}
      />

      {errors.mobile && (
        <p className="text-red-500 text-[11px] sm:text-xs mb-1">
          {errors.mobile}
        </p>
      )}

      <button
        onClick={handleGetOtp}
        disabled={!!errors.mobile || mobile.length !== 10}
        className="w-full mt-2 bg-black text-white py-2
                   text-xs sm:text-sm
                   rounded-md font-semibold hover:bg-gray-900
                   transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Get OTP
      </button>
    </div>
  );
}

export default LoginWithMobile;
