// import React, { useContext, useEffect, useState } from "react";
// import { FormContext } from "../../../../Context/FormContext";
// import { apiGet } from "../../../../Config/ApiService/ApiService";
// import ENDPOINTS from "../../../../Config/Endpoints";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { FiChevronDown } from "react-icons/fi";

// export default function CollegeEditeProf() {
//   const {
//     formData,
//     updateField,
//     errors,
//     resetForm,
//     clearFieldError,
//   } = useContext(FormContext);

//   const [submitting, setSubmitting] = useState(false);
//   const [showStateDropdown, setShowStateDropdown] = useState(false);
//   const [stateSearch, setStateSearch] = useState("");

//   const statesList = [
//     "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
//     "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
//     "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
//     "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
//     "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
//     "Uttarakhand", "West Bengal"
//   ];

//   const filteredStates = statesList.filter((s) =>
//     s.toLowerCase().includes(stateSearch.toLowerCase())
//   );

//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;

//         const res = await apiGet(ENDPOINTS.COLLEGE_PROFILE, token);
//         const data = res?.college;

//         if (data) {
//           updateField("collegeName", data.collegeName || "");
//           updateField("email", data.email || "");
//           updateField("mobile", data.mobile || "");
//           updateField("contactPersonName", data.contactPersonName || "");
//           updateField("department", data.department || "");
//           updateField("state", data.state || "");
//         }
//       } catch (err) {
//         toast.error("Failed to fetch profile data");
//         console.error("Error fetching college profile:", err);
//       }
//     };

//     fetchProfile();
//   }, [updateField]);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Basic validation
//     if (!formData.collegeName || !formData.email || !formData.mobile) {
//       toast.error("Please fill in all required fields");
//       return;
//     }

//     setSubmitting(true);

//     setTimeout(() => {
//       console.log("College Profile Submitted:", formData);
//       toast.success("College profile updated!");
//       setSubmitting(false);
//     }, 1500);
//   };

//   return (
//     <div className="min-h-screen bg-repeat-y bg-amber-50 flex items-center justify-center">
//       <div className="max-w-lg mb-10 w-full mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-md relative">
//         <h2 className="text-xl sm:text-2xl font-bold mb-6">Edit College Profile</h2>

//         <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6" autoComplete="off">
//           {/* College Name */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">College Name</label>
//             <input
//               type="text"
//               value={formData.collegeName || ""}
//               onChange={(e) => {
//                 const value = e.target.value;
//                 if (/^[a-zA-Z\s]*$/.test(value)) {
//                   updateField("collegeName", value);
//                   if (errors.collegeName) clearFieldError("collegeName");
//                 } else {
//                   toast.error("Only letters and spaces are allowed");
//                 }
//               }}
//               placeholder="Name"
//               className={`w-full text-sm px-4 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.collegeName ? "border-2 border-red-500" : "border border-gray-300"
//               }`}
//             />
//             {errors.collegeName && <p className="text-red-500 text-xs mt-1">{errors.collegeName}</p>}
//           </div>

//           {/* Mobile */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
//             <input
//               type="tel"
//               value={formData.mobile || ""}
//               onChange={(e) => updateField("mobile", e.target.value)}
//               placeholder="Mobile Number"
//               className={`w-full text-sm px-4 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.mobile ? "border-2 border-red-500" : "border border-gray-300"
//               }`}
//             />
//             {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
//           </div>

//           {/* State */}
//           <div className="relative sm:col-span-2">
//             <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
//             <div
//               className={`w-full flex items-center bg-gray-100 rounded px-4 py-2 text-sm focus-within:ring-2 focus-within:ring-yellow-500 ${
//                 errors.state ? "border-2 border-red-500" : "border border-gray-300"
//               }`}
//               onClick={() => setShowStateDropdown(!showStateDropdown)}
//             >
//               <input
//                 type="text"
//                 value={stateSearch}
//                 onChange={(e) => {
//                   setStateSearch(e.target.value);
//                   updateField("state", e.target.value);
//                   if (errors.state) clearFieldError("state");
//                   setShowStateDropdown(true);
//                 }}
//                 placeholder="Select or search state"
//                 className="bg-transparent w-full focus:outline-none"
//               />
//               <FiChevronDown className="ml-2 text-gray-600" />
//             </div>

//             {showStateDropdown && filteredStates.length > 0 && (
//               <ul className="absolute z-10 bg-white border border-gray-200 mt-1 max-h-40 overflow-auto rounded w-full shadow">
//                 {filteredStates.map((state, index) => (
//                   <li
//                     key={index}
//                     onClick={() => {
//                       updateField("state", state);
//                       setStateSearch(state);
//                       setShowStateDropdown(false);
//                       clearFieldError("state");
//                     }}
//                     className="px-3 py-2 text-sm hover:bg-yellow-100 cursor-pointer"
//                   >
//                     {state}
//                   </li>
//                 ))}
//               </ul>
//             )}
//             {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
//             <input
//               type="email"
//               value={formData.email || ""}
//               onChange={(e) => updateField("email", e.target.value)}
//               placeholder="Email"
//               className={`w-full text-sm px-4 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.email ? "border-2 border-red-500" : "border border-gray-300"
//               }`}
//             />
//             {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
//           </div>

//           {/* Contact Person Name */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Contact Person Name</label>
//             <input
//               type="text"
//               value={formData.contactPersonName || ""}
//               onChange={(e) => {
//                 const value = e.target.value;
//                 if (/^[a-zA-Z\s]*$/.test(value)) {
//                   updateField("contactPersonName", value);
//                   if (errors.contactPersonName) clearFieldError("contactPersonName");
//                 } else {
//                   toast.error("Only letters and spaces are allowed");
//                 }
//               }}
//               placeholder="Contact person"
//               className={`w-full text-sm px-4 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.contactPersonName ? "border-2 border-red-500" : "border border-gray-300"
//               }`}
//             />
//             {errors.contactPersonName && (
//               <p className="text-red-500 text-xs mt-1">{errors.contactPersonName}</p>
//             )}
//           </div>

//           {/* Department */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
//             <input
//               type="text"
              
//               value={formData.department || ""}
//               onChange={(e) => {
//                 const value = e.target.value;
//                 if (/^[a-zA-Z\s]*$/.test(value)) {
//                   updateField("department", value);
//                   if (errors.department) clearFieldError("department");
//                 } else {
//                   toast.error("Only letters and spaces are allowed");
//                 }
//               }}
//               placeholder="Enter your department"
//               className={`w-full text-sm px-4 py-2 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
//                 errors.department ? "border-2 border-red-500" : "border border-gray-300"
//               }`}
//             />
//             {errors.department && (
//               <p className="text-red-500 text-xs mt-1">{errors.department}</p>
//             )}
//           </div>

//           {/* Submit Buttons */}
//           <div className="sm:col-span-2 flex flex-col sm:flex-row justify-end sm:space-x-4 space-y-3 sm:space-y-0 mt-6">
//             <button
//               type="button"
//               onClick={resetForm}
//               className="px-4 py-2 border rounded-lg hover:bg-gray-100 text-sm"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={submitting}
//               className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 text-sm"
//             >
//               {submitting ? "Saving..." : "Save Changes"}
//             </button>
//           </div>
//         </form>

//         {/* Toast Notification */}
//         <ToastContainer position="top-right" autoClose={2000} />
//       </div>
//     </div>
//   );
// }
















import React, { useContext, useEffect, useState } from "react";
import { FormContext } from "../../../../Context/FormContext";
import { apiGet, apiPost } from "../../../../Config/ApiService/ApiService";
import ENDPOINTS from "../../../../Config/Endpoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CollegeEditeProf() {
  const {
    formData,
    updateField,
    errors,
    resetForm,
    clearFieldError,
  } = useContext(FormContext);

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await apiGet(ENDPOINTS.COLLEGE_PROFILE, token);
        const data = res?.college;

        if (data) {
          updateField("collegeName", data.collegeName || "");
          updateField("email", data.email || "");
          updateField("mobile", data.mobile || "");
          updateField("contactPersonName", data.contactPersonName || "");
          updateField("department", data.department || "");
          updateField("state", data.state || "");
        }
      } catch (err) {
        toast.error("Failed to fetch profile data");
        console.error("Error fetching college profile:", err);
      }
    };

    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.collegeName || !formData.email || !formData.mobile) {
      toast.error("Please fill in all required fields");
      return;
    }

    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      const payload = {
        collegeName: formData.collegeName,
        email: formData.email,
        mobile: formData.mobile,
        contactPersonName: formData.contactPersonName,
        department: formData.department,
        state: formData.state,
      };

      await apiPost(ENDPOINTS.COLLEGE_PROFILE + "/update", payload, token);

      toast.success("College profile updated!");
    } catch (error) {
      toast.error("Update failed!");
      console.error("Update error:", error);
    }

    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-repeat-y bg-amber-100 flex items-center justify-center">
      <div className="max-w-lg mb-10 w-full mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-md relative">
        <h2 className="text-xl sm:text-2xl font-bold mb-6">Edit College Profile</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* College Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">College Name</label>
              <input
                type="text"
                value={formData.collegeName || ""}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^[a-zA-Z\s]*$/.test(value)) {
                    updateField("collegeName", value);
                    if (errors.collegeName) clearFieldError("collegeName");
                  } else {
                    toast.error("Only letters and spaces are allowed");
                  }
                }}
                className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
                  errors.collegeName ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="College Name"
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
              <input
                type="tel"
                value={formData.mobile || ""}
                onChange={(e) => updateField("mobile", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
                  errors.mobile ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Mobile Number"
              />
            </div>

            {/* State */}
            <div>
              <label className="block text-sm font-medium text-gray-700">State</label>
              <input
                type="text"
                value={formData.state || ""}
                onChange={(e) => updateField("state", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
                  errors.state ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="State"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                value={formData.email || ""}
                onChange={(e) => updateField("email", e.target.value)}
                className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Email"
              />
            </div>

            {/* Contact Person */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Contact Person Name</label>
              <input
                type="text"
                value={formData.contactPersonName || ""}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^[a-zA-Z\s]*$/.test(value)) {
                    updateField("contactPersonName", value);
                    if (errors.contactPersonName) clearFieldError("contactPersonName");
                  } else {
                    toast.error("Only letters and spaces are allowed");
                  }
                }}
                className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
                  errors.contactPersonName ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Contact Person"
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Department</label>
              <input
                type="text"
                value={formData.department || ""}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^[a-zA-Z\s]*$/.test(value)) {
                    updateField("department", value);
                    if (errors.department) clearFieldError("department");
                  } else {
                    toast.error("Only letters and spaces are allowed");
                  }
                }}
                className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
                  errors.department ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Department"
              />
            </div>
          </div>

          {/* Submit & Cancel Buttons */}
          <div className="flex flex-col sm:flex-row justify-end sm:space-x-4 space-y-3 sm:space-y-0 mt-6">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 border rounded-lg hover:bg-gray-100 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 text-sm"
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


