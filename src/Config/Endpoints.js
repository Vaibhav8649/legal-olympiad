// import BASE_URL from './apiConfig';


// const ENDPOINTS = {
//  LOGIN_OTP: `${BASE_URL}/auth/login-otp`,
//   VERIFY_OTP: `${BASE_URL}/auth/login-otp/verify`
  
  
// };

// export default ENDPOINTS;








const ENDPOINTS = {
  LOGIN_OTP: "/auth/login-otp",                          // For sending OTP during login and resend otp 
  LOGIN_ID_PASS : "/auth/login-password",                // For login with Email ID and Password
  VERIFY_OTP: "/auth/login-otp/verify",                  // For verifying OTP
  REGISTER_OTP: "/auth/register-otp",                    // For sending OTP during registration
  REGI_VERIFY_OTP: "/auth/verify-otp",                   // For verifying registration OTP and resend otp
  REGISTER_USER: "/auth/register",                       // For user registration
  USER_PROFILE: "/user/profile",                         // For fetching and updating user profile
  GET_COLLEGES: "/college/get-list",                     // For fetching list of colleges


  ADMIN_LOGIN: "/admin/login" ,                          // For admin login

  STUDENT_PROFILE : "/student/profile",                  // For edite fetch Student profile
  STUDENT_UPLOAD_PHOTO : "/student/upload-profile",      // for upload photo 
  STUDENT_SYLLABUS :"/student/syllabus" ,                // For Student syllabus 
  
};

export default ENDPOINTS;
