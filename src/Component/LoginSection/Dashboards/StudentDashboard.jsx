import React, { useContext } from "react";
import PopupModal from "./PopupModal";
import { FaYoutube, FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FormContext } from "../../../Context/FormContext";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { showPopup, setShowPopup } = useContext(FormContext);

  const handleAboutExam = () => {
    navigate("/about-exam");
  };

  return (
    <div className="font-sans text-gray-800 relative">
      <PopupModal show={showPopup} onClose={() => setShowPopup(false)} />

      <div
        className={`transition-all duration-300 ${
          showPopup ? "blur-sm" : "blur-0"
        }`}
      >
        {/* ================= Hero Section ================= */}
        <section className="relative bg-black text-white h-[420px] flex items-center justify-center">
          <img
            src="/Logosection/heropage.png"
            alt="heropage"
            className="absolute inset-0 w-full h-full object-cover opacity-70 z-0"
          />
          <div className="absolute inset-0 bg-blur-sm z-0" />
          <div className="relative z-10 px-4 sm:px-8 md:px-20 max-w-4xl text-center">
            <h4 className="text-base sm:text-lg md:text-xl font-medium mb-2 uppercase text-white">
              ENROLL NOW FOR
            </h4>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-yellow-500 mb-4">
              LEGAL OLYMPIAD 2025
            </h2>
            <p className="text-white text-sm sm:text-base md:text-lg mb-6">
              Save the Date <strong>Nov 9, 2025</strong>
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={handleAboutExam}
                className="px-5 py-2 border border-white text-white rounded-md hover:bg-white hover:text-black transition"
              >
                About the Exam
              </button>
              <button className="px-5 py-2 bg-[#CDA301] text-black rounded-md hover:bg-yellow-600 transition"
                 onClick={() => navigate("/student/single/pay")}
              >
                Pay
              </button>
            </div>
          </div>
        </section>

        {/* ================= Our Features ================= */}
        <section className="py-16 px-4 sm:px-6 md:px-10 bg-white">
          <h3 className="text-2xl font-semibold mb-10">Our Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                title: "Our Publications",
                img: "/Logosection/demo1.png",
                desc: "Stay updated with thought leadership and expert insights from across the legal ecosystem. Our publications provide analysis, case studies, and guidance to help students, professionals, and mentors navigate the evolving world of law.",
                route: "/ourpublicationcards",
              },
              {
                title: "Our Podcasts",
                img: "/Logosection/demo2.png",
                desc: "Tune in to engaging conversations with leading lawyers, judges, and educators. Our podcast brings real-world legal stories, debates, and career advice directly to you anytime, anywhere.",
                route: "/podcast",
              },
              {
                title: "Get a Mentor",
                img: "/Logosection/demo3.png",
                desc: "Connect with experienced legal professionals who can guide your journey. Personalized mentorship at LegalO ensures you gain practical knowledge, career insights, and the confidence to excel in your chosen field.",
              },
              {
                title: "Webinar",
                img: "/Logosection/demo4.png",
                desc: "Participate in live, interactive sessions with top legal minds. LegalO webinars cover current legal developments, skill-building workshops, and career guidance to keep you ahead of the curve.",
              },
              {
                title: "Court Craft",
                img: "/Logosection/demo5.png",
                desc: "Master the art of advocacy with *Court Craft* a hands-on program designed to hone courtroom skills, drafting techniques, and litigation strategies under the guidance of seasoned practitioners.",
              },
              {
                title: "Job Board",
                img: "/Logosection/demo6.png",
                desc: "Explore exciting career opportunities tailored for law students and professionals. Our curated job board connects talent with internships, clerkships, and full-time positions across law firms and corporations.",
              },
            ].map((item, i) => (
              <div
                key={i}
                onClick={() => {
                  if (item.route) navigate(item.route);
                }}
                className={`bg-white shadow-md rounded-lg overflow-hidden ${
                  item.route ? "cursor-pointer hover:shadow-lg hover:ring-2 hover:ring-yellow-500 transition-all duration-200" : ""
                }`}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full max-h-82 md:max-h-72 object-contain bg-gray-100"
                />
                <div className="p-4">
                  <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                  <a className="text-blue-500 text-sm mt-3 inline-block hover:underline">
                    {i >= 2 ? "Coming Soon" : ""}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= Video/Webinar Clips ================= */}
        <section className="py-16 px-4 sm:px-6 md:px-10 bg-gray-50">
          <h3 className="text-2xl font-semibold mb-10">Video / Webinar Clips</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                title: "Using YouTube for Collaborative Learning",
                img: "/Logosection/youtube1.png",
                views: "3.5K views",
                daysAgo: "15 Days ago",
              },
              {
                title: "Using Videos for Collaborative Learning",
                img: "/Logosection/youtube2.png",
                views: "3.5K views",
                daysAgo: "15 Days ago",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white shadow-md rounded-xl overflow-hidden w-full relative"
              >
                <div className="relative">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full aspect-video object-cover bg-gray-100"
                  />
                  <button className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-red-600 hover:bg-red-700 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg transition">
                      <FaYoutube className="text-2xl" />
                    </div>
                  </button>
                </div>

                <div className="p-4">
                  <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    eiusmod tempor incididunt ut labore et dolor...
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <FaEye className="text-sm" />
                      {item.views}
                    </span>
                    <span>{item.daysAgo}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= Footer ================= */}
        <footer className="bg-[#8C856A] text-white py-10 text-center">
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-10 mb-6">
            <a href="#">About us</a>
            <a href="#">Contact us</a>
            <a href="#">Terms & Conditions</a>
          </div>
          <div className="flex justify-center space-x-6">
            <a href="https://www.instagram.com/legalolympiad/">
              <img src="/Logosection/in.png" alt="ig" className="h-8 sm:h-10" />
            </a>
            <a href="https://www.linkedin.com/company/legalolympiad/">
              <img src="/Logosection/ln.png" alt="ln" className="h-8 sm:h-10" />
            </a>
            <a href="https://x.com/LegalOlympiad">
              <img src="/Logosection/tw.png" alt="tw" className="h-8 sm:h-10" />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
