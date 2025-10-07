import { ToastContainer } from "react-toastify";  // ✅ Make sure this import exists
import 'react-toastify/dist/ReactToastify.css';   // ✅ And the CSS is imported
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Component/LoginSection/Login";
import VerifyOtp from "./Component/LoginSection/VerifyOtp";
import Register from "./Component/RegisterSection/Register";
import RegiOtp from "./Component/RegisterSection/RegiOtp";
import StudentRegi from "./Component/RegisterSection/StudentRegi";
import ProfessionalRegi from "./Component/RegisterSection/ProfessionalRegi";
import CollegeRegi from "./Component/RegisterSection/CollegeRegi";

import StudentDashboard from "./Component/LoginSection/Dashboards/StudentDashboard";
import Our_publication_Cards from "./Component/LoginSection/Stdhomecards/Our_publication_Cards";
import OurPublication from "./Component/LoginSection/Stdhomecards/OurPublication";
import Stdpodcast from "./Component/LoginSection/Stdhomecards/Stdpodcast";
import StudentSinglePay from "./Component/LoginSection/Dashboards/StudentPay/StudentSinglePay";


import ProfessionalDashboard from "./Component/LoginSection/Dashboards/ProfessionalDashboard";
import CollegeDashboard from "./Component/LoginSection/Dashboards/CollegeDashboard";

import WhylegalO from "./Component/LoginSection/Dashboards/WhylegalO";
import AboutExam from "./Component/LoginSection/Stdhomecards/AboutExam";
import EditProfile from "./Component/LoginSection/Dashboards/EditeProfile/EditeProfile";

import DashboardLayout from "./Component/LoginSection/Dashboards/DashboardLayout";


import AdminLogin from "./Component/AdminLogin/Alogin";
import AdminDashboard from "./Component/AdminLogin/AdminDashboard";

function App() {
  return (
    
    <BrowserRouter>
   <ToastContainer
  position="top-center"   // ✅ FIXED
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
  theme="colored"
/>

      <Routes>

        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/" element={<Login />} />
        <Route path="/otp" element={<VerifyOtp />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/regiotp" element={<RegiOtp />} />
        <Route path="/registration/student" element={<StudentRegi />} />
        <Route path="/registration/professional" element={<ProfessionalRegi />} />
        <Route path="/registration/college" element={<CollegeRegi />} />

        
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard/student" element={<StudentDashboard />} />
          <Route path="/student/single/pay" element={<StudentSinglePay />} />
         <Route path="/ourpublicationcards" element={<Our_publication_Cards />} /> 
          <Route path="/stdpodcast" element={<Stdpodcast />} />
          <Route path="/stdourpublication" element={<OurPublication />} />
          <Route path="/dashboard/professional" element={<ProfessionalDashboard />} />
          <Route path="/dashboard/college" element={<CollegeDashboard />} />
          <Route path="/whylegalo" element={<WhylegalO />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/about-exam" element={<AboutExam />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}



export default App;
