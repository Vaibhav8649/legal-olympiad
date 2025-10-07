import { createContext, useState, useEffect } from "react";

export const FormContext = createContext();

export const FormProvider = ({ children }) => {
  // 🔹 Load userType from localStorage or fallback to "Student"
  const [userType, setUserTypeState] = useState(() => {
    return localStorage.getItem("userType") || "Student";
  });
 
  // 🔹 Sync userType to localStorage whenever it changes
  const setUserType = (type) => {
    setUserTypeState(type);
    localStorage.setItem("userType", type);
  };

 





  // 🔹 formData and form handling
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const setFieldError = (field, message) => {
    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const clearFieldError = (field) => {
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  };

   
const resetForm = () => {
  setFormData({
    name: "",
    email: "",
    college: "",
    program: "",
    batchYear: "",
    password: "",
    confirmPassword: "",
    mobile: "", 
  });
};


const [showPopup, setShowPopup] = useState(null);

  return (
    <FormContext.Provider
      value={{

     

        userType,
        setUserType,
        formData,
        setFormData,
        updateField,
        errors,
        setFieldError,
        clearFieldError,
        resetForm, // Expose resetForm function
        showPopup,
        setShowPopup,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};
