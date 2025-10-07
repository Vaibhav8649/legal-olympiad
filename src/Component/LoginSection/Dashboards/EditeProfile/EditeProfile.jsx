// import React, { useContext, useState, useEffect, useRef } from "react";
// import { FormContext } from "../../../Context/FormContext";
// import { useLocation } from "react-router-dom";
// import { apiGet } from "../../../Config/ApiService/ApiService";
// import ENDPOINTS from "../../../Config/Endpoints";
// import { IoChevronDown } from "react-icons/io5";

// export default function EditProfile() {
//   const location = useLocation();
//   const usertype = location.state?.userType || "User";

//   const {
//     formData,
//     updateField,
//     errors,
//     setFieldError,
//     clearFieldError,
//     resetForm,
//   } = useContext(FormContext);

//   const [collegeList, setCollegeList] = useState([]);
//   const [collegeName, setCollegeName] = useState("");
//   const [showCollegeDropdown, setShowCollegeDropdown] = useState(false);
//   const [showProgramDropdown, setShowProgramDropdown] = useState(false);
//   const [showBatchDropdown, setShowBatchDropdown] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const programOptions = ["LLB", "LLB Integrated"];
//   // We won’t statically define batchYearOptions here; we’ll derive below

//   const collegeDropdownRef = useRef(null);

//   // Fetch profile + colleges
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;

//         const profileRes = await apiGet(ENDPOINTS.STUDENT_PROFILE, token);
//         const student = profileRes?.student;

//         const collegesRes = await apiGet(ENDPOINTS.GET_COLLEGES, token);
//         const colleges = (collegesRes?.data || []).filter(
//           (c) => c.collegeName && c.collegeName.trim() !== ""
//         );
//         setCollegeList(colleges);

//         // Matched college
//         let matched = null;
//         if (student?.collegeId) {
//           matched = colleges.find((c) => c._id === student.collegeId);
//         }
//         if (matched) {
//           setCollegeName(matched.collegeName);
//           updateField("collegeId", matched._id);
//         }

//         // Fill other form fields
//         if (student) {
//           updateField("name", student.name || "");
//           updateField("email", student.email || "");
//           updateField("program", student.program || "");
//           updateField("year", student.year || "");
//         }
//       } catch (err) {
//         console.error("Error in fetchData:", err);
//       }
//     };
//     fetchData();
//   }, []);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleOutside = (ev) => {
//       if (
//         collegeDropdownRef.current &&
//         !collegeDropdownRef.current.contains(ev.target)
//       ) {
//         setShowCollegeDropdown(false);
//       }
//     };
//     document.addEventListener("mousedown", handleOutside);
//     return () => document.removeEventListener("mousedown", handleOutside);
//   }, []);

//   const validateForm = () => {
//     let valid = true;
//     if (!formData.name?.trim()) {
//       setFieldError("name", "Name is required");
//       valid = false;
//     } else clearFieldError("name");

//     if (!formData.email?.trim()) {
//       setFieldError("email", "Email is required");
//       valid = false;
//     } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
//       setFieldError("email", "Invalid email");
//       valid = false;
//     } else clearFieldError("email");

//     if (!formData.collegeId) {
//       setFieldError("college", "College is required");
//       valid = false;
//     } else clearFieldError("college");

//     if (!formData.program?.trim()) {
//       setFieldError("program", "Program is required");
//       valid = false;
//     } else clearFieldError("program");

//     if (!formData.year?.trim()) {
//       setFieldError("batchYear", "Batch year is required");
//       valid = false;
//     } else clearFieldError("batchYear");

//     return valid;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;
//     setSubmitting(true);
//     setTimeout(() => {
//       console.log("Submitted:", formData);
//       alert("Profile updated!");
//       setSubmitting(false);
//     }, 1500);
//   };

//   // Derive batchYear options based on selected program
//   const getBatchOptions = () => {
//     if (formData.program === "LLB") {
//       return ["1", "2", "3"];
//     } else if (formData.program === "LLB Integrated") {
//       return ["1", "2", "3", "4", "5"];
//     }
//     return []; // or default
//   };

//   return (
//     <div className="min-h-screen bg-repeat-y"
//  //    style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
//     >


//     <div className="max-w-xl mx-auto mt-10 bg-white p-6 sm:p-8 rounded-lg  shadow-md relative" >
//       <h2 className="text-xl sm:text-2xl font-bold mb-6">Edit Profile</h2>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-4 mb-6">
//           <img
//             src="/Logosection/profile.png"
//             alt="Profile"
//             className="w-20 h-20 rounded-full object-cover"
//           />
//           <div className="mt-4 sm:mt-0 text-center sm:text-left">
//             <p className="font-semibold text-lg">{formData.name || "Your Name"}</p>
//             <p className="text-sm text-gray-500">{usertype}</p>
//             <button type="button" className="text-blue-500 text-sm hover:underline">
//               Change Photo
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           {/* Name */}
//           <div>
//             <label className="block text-gray-700 font-medium text-sm">Name</label>
//             <input
//               type="text"
//               value={formData.name || ""}
//               onChange={(e) => updateField("name", e.target.value)}
//               className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
//                 errors.name ? "border-red-500" : "border-gray-300"
//               }`}
//               placeholder="Enter your name"
//             />
//             {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block text-gray-700 font-medium text-sm">Email</label>
//             <input
//               type="email"
//               value={formData.email || ""}
//               onChange={(e) => updateField("email", e.target.value)}
//               className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
//                 errors.email ? "border-red-500" : "border-gray-300"
//               }`}
//               placeholder="Enter email"
//             />
//             {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
//           </div>

//           {/* College Dropdown */}
//           <div className="relative" ref={collegeDropdownRef}>
//             <label className="block text-gray-700 font-medium text-sm">College Name</label>
//             <div className="relative">
//               <input
//                 type="text"
//                 value={collegeName}
//                 onChange={(e) => {
//                   const v = e.target.value;
//                   setCollegeName(v);
//                   updateField("collegeId", ""); // clear ID until selection
//                   setShowCollegeDropdown(true);
//                 }}
//                 onFocus={() => setShowCollegeDropdown(true)}
//                 placeholder="Select college"
//                 className="w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100"
//               />
//               <IoChevronDown
//                 className="absolute right-0 top-[15px] text-xl cursor-pointer text-gray-600"
//                 onClick={() => setShowCollegeDropdown((prev) => !prev)}
//               />
//             </div>

//             {showCollegeDropdown && (
//               <ul className="absolute z-10 w-full bg-white border rounded shadow max-h-40 overflow-auto mt-1 text-sm">
//                 {collegeList.length > 0 ? (
//                   collegeList
//                     .filter((c) =>
//                       (c.collegeName || "").toLowerCase().includes(collegeName.toLowerCase())
//                     )
//                     .map((c) => (
//                       <li
//                         key={c._id}
//                         className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                         onClick={() => {
//                           setCollegeName(c.collegeName);
//                           updateField("collegeId", c._id);
//                           clearFieldError("college");
//                           setShowCollegeDropdown(false);
//                         }}
//                       >
//                         {c.collegeName}
//                       </li>
//                     ))
//                 ) : (
//                   <li className="px-4 py-2 text-gray-500">No colleges found</li>
//                 )}
//               </ul>
//             )}
//             {errors.college && <p className="text-red-500 text-sm mt-1">{errors.college}</p>}
//           </div>

//           {/* Program Dropdown */}
//           <div className="relative">
//             <label className="block text-gray-700 font-medium text-sm">Program</label>
//             <div className="relative">
//               <input
//                 type="text"
//                 value={formData.program || ""}
//                 readOnly
//                 onClick={() => setShowProgramDropdown((p) => !p)}
//                 placeholder="Select program"
//                 className="w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 cursor-pointer"
//               />
//               <IoChevronDown
//                 className="absolute right-0 top-[15px] text-xl cursor-pointer text-gray-600"
//                 onClick={() => setShowProgramDropdown((p) => !p)}
//               />
//             </div>
//             {showProgramDropdown && (
//               <ul className="absolute z-10 w-full bg-white border rounded shadow max-h-40 overflow-auto mt-1 text-sm">
//                 {programOptions.map((prog) => (
//                   <li
//                     key={prog}
//                     className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                     onClick={() => {
//                       updateField("program", prog);
//                       clearFieldError("program");
//                       setShowProgramDropdown(false);
//                       // Also clear year when program changes
//                       updateField("year", "");
//                     }}
//                   >
//                     {prog}
//                   </li>
//                 ))}
//               </ul>
//             )}
//             {errors.program && <p className="text-red-500 text-sm mt-1">{errors.program}</p>}
//           </div>

//           {/* Batch Year Dropdown */}
//           <div className="relative">
//             <label className="block text-gray-700 font.medium text-sm">Batch Year</label>
//             <div className="relative">
//               <input
//                 type="text"
//                 value={formData.year || ""}
//                 readOnly
//                 onClick={() => setShowBatchDropdown((b) => !b)}
//                 placeholder="Select batch year"
//                 className="w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 cursor-pointer"
//               />
//               <IoChevronDown
//                 className="absolute right-0 top-[15px] text-xl cursor-pointer text-gray-600"
//                 onClick={() => setShowBatchDropdown((b) => !b)}
//               />
//             </div>
//             {showBatchDropdown && (
//               <ul className="absolute z-10 w-full bg-white border rounded shadow max-h-40 overflow-auto mt-1 text-sm">
//                 {getBatchOptions().map((yr) => (
//                   <li
//                     key={yr}
//                     className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                     onClick={() => {
//                       updateField("year", yr);
//                       clearFieldError("batchYear");
//                       setShowBatchDropdown(false);
//                     }}
//                   >
//                     {yr}
//                   </li>
//                 ))}
//                 {getBatchOptions().length === 0 && (
//                   <li className="px-4 py-2 text-gray-500">Select program first</li>
//                 )}
//               </ul>
//             )}
//             {errors.batchYear && <p className="text-red-500 text-sm mt-1">{errors.batchYear}</p>}
//           </div>
//         </div>

//         <div className="flex flex-col sm:flex-row justify-end sm:space-x-4 space-y-3 sm:space-y-0">
//           <button
//             type="button"
//             onClick={resetForm}
//             className="px-4 py-2 border rounded-lg hover:bg-gray-100"
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             disabled={submitting}
//             className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
//           >
//             {submitting ? "Saving..." : "Save Changes"}
//           </button>
//         </div>
//       </form>
//     </div>
//     </div>
//   );
// }




















// import React, { useContext, useState, useEffect, useRef } from "react";
// import { FormContext } from "../../../../Context/FormContext";
// import { useLocation } from "react-router-dom";
// import { apiGet } from "../../../../Config/ApiService/ApiService";
// import ENDPOINTS from "../../../../Config/Endpoints";

// export default function EditProfile() {
//   const location = useLocation();
//   const usertype = location.state?.userType?.toLowerCase() || "student";

//   const {
//     formData,
//     updateField,
//     errors,
//     setFieldError,
//     clearFieldError,
//     resetForm,
//   } = useContext(FormContext);

//   const [collegeList, setCollegeList] = useState([]);
//   const [collegeName, setCollegeName] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   const programOptions = ["LLB", "LLB Integrated"];

//   // Fetch profile + colleges
   

//   useEffect(() => {
//   const fetchData = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) return;

//       // Determine API based on user type
//       let endpoint = ENDPOINTS.STUDENT_PROFILE;
//       if (usertype === "college") endpoint = ENDPOINTS.COLLEGE_PROFILE;
//       else if (usertype === "professional") endpoint = ENDPOINTS.PROFESSIONAL_PROFILE;

//       const profileRes = await apiGet(endpoint, token);
//       const data = profileRes?.student || profileRes?.college || profileRes?.professional;

//       // Fill form fields
//       if (data) {
//         updateField("name", data.name || "");
//         updateField("email", data.email || "");
//         updateField("program", data.program || "");
//         updateField("year", data.year || "");
//         setCollegeName(data.collegeName || ""); // 👈 Set collegeName here
//       }
//     } catch (err) {
//       console.error("Error fetching profile:", err);
//     }
//   };
//   fetchData();
// }, [usertype]);


//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     setTimeout(() => {
//       console.log("Submitted:", formData);
//       alert("Profile updated!");
//       setSubmitting(false);
//     }, 1500);
//   };

//   return (
//     <div
//       className="min-h-screen bg-repeat-y bg-amber-50 "
     
//     >
//       <div className="max-w-xl mx-auto   bg-white p-6 sm:p-8 rounded-lg shadow-md relative">
//         <h2 className="text-xl sm:text-2xl font-bold mb-6">Edit Profile</h2>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Profile Image + Name */}
//           <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-4 mb-6">
//             <img
//               src="/Logosection/profile.png"
//               alt="Profile"
//               className="w-20 h-20 rounded-full object-cover"
//             />
//             <div className="mt-4 sm:mt-0 text-center sm:text-left">
//               <p className="font-semibold text-lg">{formData.name || "Your Name"}</p>
//               <p className="text-sm text-gray-500">{usertype}</p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//             {/* Name (Editable) */}
//             <div>
//               <label className="block text-gray-700 font-medium text-sm">Name</label>
//               <input
//                 type="text"
//                 value={formData.name || ""}
//                 onChange={(e) => updateField("name", e.target.value)}
//                 className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
//                   errors.name ? "border-red-500" : "border-gray-300"
//                 }`}
//               />
//             </div>

//             {/* Email (Editable) */}
//             <div>
//               <label className="block text-gray-700 font-medium text-sm">Email</label>
//               <input
//                 type="email"
//                 value={formData.email || ""}
//                 onChange={(e) => updateField("email", e.target.value)}
//                 className={`w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 focus:outline-none ${
//                   errors.email ? "border-red-500" : "border-gray-300"
//                 }`}
//               />
//             </div>

//             {/* College (Readonly) */}
//             <div>
//               <label className="block text-gray-700 font-medium text-sm">College</label>
//               <input
//                 type="text"
//                 value={collegeName || ""}
//                 readOnly
//                 className="w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 cursor-not-allowed"
//               />
//             </div>

//             {/* Program (Readonly) */}
//             <div>
//               <label className="block text-gray-700 font-medium text-sm">Program</label>
//               <input
//                 type="text"
//                 value={formData.program || ""}
//                 readOnly
//                 className="w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 cursor-not-allowed"
//               />
//             </div>

//             {/* Year (Readonly) */}
//             <div>
//               <label className="block text-gray-700 font-medium text-sm">Year</label>
//               <input
//                 type="text"
//                 value={formData.year || ""}
//                 readOnly
//                 className="w-full border rounded-lg px-4 py-2 mt-1 text-sm bg-gray-100 cursor-not-allowed"
//               />
//             </div>
//           </div>

//           {/* Submit Button */}
//           <div className="flex flex-col sm:flex-row justify-end sm:space-x-4 space-y-3 sm:space-y-0">
//             <button
//               type="button"
//               onClick={resetForm}
//               className="px-4 py-2 border rounded-lg hover:bg-gray-100"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={submitting}
//               className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
//             >
//               {submitting ? "Saving..." : "Save Changes"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }




















import React, { useContext } from "react";
import { FormContext } from "../../../../Context/FormContext";
import StudentEditeProf from "./StudentEditeProf";
import ProfessionalEditProf from "./ProfessionalEditProf";
import CollegeEditeProf from "./CollegeEditeProf" ;

export default function EditProfile() {
  const {  userType } = useContext(FormContext);

  // Normalize and check userType
  const normalizedUserType = userType;

  if (!normalizedUserType) {
    return <div className="p-4 text-red-500">User type not available. Please log in again.</div>;
  }

  return (
    <>
      {normalizedUserType === "Student" && <StudentEditeProf />}
      {normalizedUserType === "College" && <CollegeEditeProf />}
      {normalizedUserType === "Professional" && <ProfessionalEditProf />}
    </>
  );
}
