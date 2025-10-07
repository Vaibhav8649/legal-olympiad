// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import ENDPOINTS from "../../../Config/Endpoints";
// import { apiPost } from "../../../Config/ApiService/ApiService";
// import { FaEye, FaTimes, FaDownload } from "react-icons/fa";

// export default function AboutExam() {
//   const navigate = useNavigate();
//   const [showPDFModal, setShowPDFModal] = useState(false);
//   const [selectedPDF, setSelectedPDF] = useState(null);

//   const handleSyllabus = () => {
//     const token = localStorage.getItem("token");
//     const fetchSyllabus = async () => {
//       try {
//         const res = await apiPost(ENDPOINTS.SYLLABUS, token);
//         if (res && res.syllabusUrl) {
//           window.open(res.syllabusUrl, "_blank");
//         } else {
//           console.error("Syllabus URL not found in response");
//         }
//       } catch (error) {
//         console.error("Error fetching syllabus:", error);
//       }
//     };
//     fetchSyllabus();
//   };

//   const openPDFModal = (pdfPath) => {
//     setSelectedPDF(pdfPath);
//     setShowPDFModal(true);
//   };

//   const closePDFModal = () => {
//     setSelectedPDF(null);
//     setShowPDFModal(false);
//   };

//   return (
//     <div className="flex flex-col min-h-screen bg-repeat-y"
//       style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
//     >
//       {/* Main Content */}
//       <main className="flex-grow">
//         <section className="max-w-6xl mx-auto p-6 md:p-10 lg:p-12">
//           <div className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-md rounded-xl shadow-md p-6 md:p-10">
//             {/* Header */}
//             <header className="mb-8">
//               <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
//                 About Legal Olympiad
//               </h1>
//               <p className="mt-3 text-lg text-slate-700 dark:text-slate-300">
//                 A national-level competition for law students to test knowledge, sharpen
//                 reasoning, and gain career-focused insights.
//               </p>
//             </header>

//             {/* Benefits Section */}
//             <section className="space-y-8">
//               <h2 className="text-2xl font-semibold text-[#CDA301]">Benefits of Participation</h2>

//               {[
//                 {
//                   title: "Sharpening Competitive Edge",
//                   desc: "Participation in a national-level Olympiad exposes students to a wide range of legal problems, statutes, and case scenarios. It helps build speed, accuracy, and confidence — essential qualities for excelling in exams like CLAT (PG), judiciary, UGC-NET, and other competitive law assessments.",
//                 },
//                 {
//                   title: "Enhancing Logical Reasoning and Analytical Ability",
//                   desc: "Olympiad questions are designed to test more than rote learning; they focus on critical thinking, application of principles, and problem-solving. This strengthens logical reasoning, analytical structuring, and argumentation — skills that are the backbone of effective lawyering.",
//                 },
//                 {
//                   title: "Future Career Mapping",
//                   desc: "The Olympiad provides students with a clear picture of their strengths and areas for improvement. Performance reports, rankings, and feedback act as career-mapping tools, helping students align their academic journey with future aspirations such as corporate law, litigation, academia, or public service.",
//                 },
//                 {
//                   title: "Exposure and Recognition",
//                   desc: "National-level rankings and certificates add weight to a student’s CV and can be valuable in internships, placements, and higher studies applications. It demonstrates initiative, discipline, and commitment to continuous learning — qualities that law firms, courts, and institutions value.",
//                 },
//                 {
//                   title: "Mentorship and Knowledge Enrichment",
//                   desc: "Alongside the competition, students gain access to mentoring sessions, podcasts, and curated content from experts. This broadens their perspective beyond classroom learning and connects them with evolving legal trends.",
//                 },
//               ].map((item, idx) => (
//                 <div key={idx}>
//                   <h3 className="text-lg font-semibold text-black dark:text-white">{item.title}</h3>
//                   <p className="mt-2 text-slate-700 dark:text-slate-300">{item.desc}</p>
//                 </div>
//               ))}
//             </section>

//             {/* Syllabus Card */}
//             <section className="mt-12 border rounded-lg p-6 bg-white/70 dark:bg-slate-800/70 shadow">
//               <h2 className="text-xl font-semibold text-[#CDA301] mb-2">Syllabus</h2>
//               <p className="text-slate-700 dark:text-slate-300 mb-4">
//                 The Legal Olympiad syllabus covers key areas of law including Constitutional
//                 Law, Criminal Law, Contract Law, and more.
//               </p>
//               <div className="flex justify-center">
//                 <button
//                   onClick={handleSyllabus}
//                   className="px-5 py-2 rounded-md bg-black text-white hover:bg-[#CDA301] hover:text-black hover:font-semibold transition"
//                 >
//                   View Syllabus
//                 </button>
//               </div>
//             </section>

//             {/* OMR Sheet Section */}
//             {/* OMR Sheet Section */}
//             <section className="mt-12">
//               <h2 className="text-xl font-semibold text-black mb-4">OMR-SHEET</h2>
//               <p className="text-slate-700 dark:text-slate-300 mb-6">
//                 This image provides a clear depiction of the OMR Answer Sheet used during the examination.
//                 Candidates will record all responses by correctly bubbling the corresponding choices.
//                 The sheet is also used for filling in personal details, such as the Roll Number,
//                 making familiarity with its layout essential prior to the test.
//               </p>
//               <div className="flex flex-col md:flex-row gap-6 items-center">
//                 <div className="relative w-full max-w-xs   border rounded shadow-md">
//                   <img
//                     src="/pdfs/omrtham.png"
//                     alt="OMR Preview"
//                     className="rounded-md w-full "
//                   />
//                   <button
//                     onClick={() => openPDFModal("/pdfs/omr.pdf")}
//                     className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-200"
//                   >
//                     <FaEye className="text-gray-700" />
//                   </button>
//                 </div>
//               </div>
//             </section>

//             {/* Handbook Section */}
//             <section className="mt-12">
//               <h2 className="text-xl font-semibold text-black mb-4">HANDBOOK</h2>
//               <p className="text-slate-700 dark:text-slate-300 mb-6">
//                 Upon registration, participants receive the Legal Olympiad Handbook, an essential guide for the competition.
//                 This comprehensive resource delivers necessary information, including the official exam structure,
//                 specific instructions on how to appear for the test, and all other important rules and details needed for preparation.
//               </p>
//               <div className="flex flex-col md:flex-row gap-6 items-center">
//                 {[1, 2].map((n) => (
//                   <div key={n} className="relative w-full max-w-xs border rounded shadow-md">
//                     <img
//                       src={`/pdfs/handbook${n === 2 ? "2" : "tham"}.png`}
//                       alt={`Handbook Preview ${n}`}
//                       className="rounded-md w-xs "
//                     />
//                     <button
//                       onClick={() => openPDFModal("/pdfs/handbook.pdf")}
//                       className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-200"
//                     >
//                       <FaEye className="text-gray-700" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </section>

//           </div>
//         </section>
//       </main>

//       {/* Fullscreen PDF Modal */}
//       {showPDFModal && selectedPDF && (
//         <div className="fixed inset-0 z-50 bg-black flex flex-col w-screen h-screen">
//           <div className="flex justify-end p-4">
//             <button
//               onClick={closePDFModal}
//               className="text-white text-2xl hover:text-red-500"
//               title="Close"
//             >
//               <FaTimes />
//             </button>
//           </div>
//           <div className="flex-1 overflow-hidden">
//             <iframe
//               src={selectedPDF}
//               className="w-full h-full"
//               title="PDF Fullscreen Viewer"
//             />
//           </div>
//           <div className="absolute bottom-6 right-6">
//             <a
//               href={selectedPDF}
//               download
//               className="bg-[#CDA301] hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded shadow-md transition"
//             >
//               <FaDownload className="inline mr-2" />
//               Download PDF
//             </a>
//           </div>
//         </div>
//       )}

//       {/* Footer Full Width */}
//       <footer className="w-full bg-gray-100 border-t border-gray-300 text-center py-12 mt-auto">
//         <div className="max-w-6xl mx-auto px-4">
//           <h2 className="text-lg font-medium text-gray-700 mb-1">ENROLL NOW FOR</h2>
//           <h1 className="text-2xl md:text-3xl font-bold text-yellow-600 mb-2">
//             LEGAL OLYMPIAD 2025
//           </h1>
//           <p className="text-gray-500 mb-6">Save the Date: Nov 9, 2025</p>
//           <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold shadow-md transition">
//             Pay Now
//           </button>
//         </div>
//       </footer>
//     </div>
//   );
// }























import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ENDPOINTS from "../../../Config/Endpoints";
import { apiPost , apiGet } from "../../../Config/ApiService/ApiService";
import { FaEye, FaTimes, FaDownload } from "react-icons/fa";
import { useEffect } from "react";
import { useContext } from "react";
import { FormContext } from "../../../Context/FormContext";


export default function AboutExam() {
  const navigate = useNavigate();
  const [showPDFModal, setShowPDFModal] = useState(false);
  const [selectedPDF, setSelectedPDF] = useState(null);

const [syllabusData, setSyllabusData] = useState([]);
const [syllabusTitle, setSyllabusTitle] = useState("");
const [program, setProgram] = useState("");

const { userType } = useContext(FormContext);






useEffect(() => {
  const fetchSyllabus = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await apiGet(ENDPOINTS.STUDENT_SYLLABUS, token);
      if (res && res.syllabus && res.syllabus.subjects) {
        setSyllabusData(res.syllabus.subjects);
        setSyllabusTitle(res.syllabus.title);
        setProgram(res.syllabus.program);
      }
    } catch (error) {
      console.error("Failed to fetch syllabus:", error);
    }
  };

  fetchSyllabus();
}, []);







  const handleSyllabus = () => {
    const token = localStorage.getItem("token");
    const fetchSyllabus = async () => {
      try {
        const res = await apiPost(ENDPOINTS.SYLLABUS, token);
        if (res && res.syllabusUrl) {
          window.open(res.syllabusUrl, "_blank");
        } else {
          console.error("Syllabus URL not found in response");
        }
      } catch (error) {
        console.error("Error fetching syllabus:", error);
      }
    };
    fetchSyllabus();
  };

  const openPDFModal = (pdfPath) => {
    setSelectedPDF(pdfPath);
    setShowPDFModal(true);
  };

  const closePDFModal = () => {
    setSelectedPDF(null);
    setShowPDFModal(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-repeat-y"
      style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
    >
      {/* Main Content */}
      <main className="flex-grow">
        <section className="max-w-6xl mx-auto p-6 md:p-10 lg:p-12">
          <div className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-md rounded-xl shadow-md p-6 md:p-10">
            {/* Header */}
            <header className="mb-8">
              <h1 className="text-3xl md:text-4xl text-center font-bold text-gray-900 dark:text-white">
                About Legal Olympiad
              </h1>
              <p className="mt-3 text-lg text-slate-700 dark:text-slate-300">
                A national-level competition for law students to test knowledge, sharpen
                reasoning, and gain career-focused insights.
              </p>
            </header>

            {/* Benefits Section */}
            <section className="space-y-8">
              <h2 className="text-2xl font-semibold text-[#CDA301]">Benefits of Participation</h2>

              {[
                {
                  title: "Sharpening Competitive Edge",
                  desc: "Participation in a national-level Olympiad exposes students to a wide range of legal problems, statutes, and case scenarios. It helps build speed, accuracy, and confidence — essential qualities for excelling in exams like CLAT (PG), judiciary, UGC-NET, and other competitive law assessments.",
                },
                {
                  title: "Enhancing Logical Reasoning and Analytical Ability",
                  desc: "Olympiad questions are designed to test more than rote learning; they focus on critical thinking, application of principles, and problem-solving. This strengthens logical reasoning, analytical structuring, and argumentation — skills that are the backbone of effective lawyering.",
                },
                {
                  title: "Future Career Mapping",
                  desc: "The Olympiad provides students with a clear picture of their strengths and areas for improvement. Performance reports, rankings, and feedback act as career-mapping tools, helping students align their academic journey with future aspirations such as corporate law, litigation, academia, or public service.",
                },
                {
                  title: "Exposure and Recognition",
                  desc: "National-level rankings and certificates add weight to a student’s CV and can be valuable in internships, placements, and higher studies applications. It demonstrates initiative, discipline, and commitment to continuous learning — qualities that law firms, courts, and institutions value.",
                },
                {
                  title: "Mentorship and Knowledge Enrichment",
                  desc: "Alongside the competition, students gain access to mentoring sessions, podcasts, and curated content from experts. This broadens their perspective beyond classroom learning and connects them with evolving legal trends.",
                },
              ].map((item, idx) => (
                <div key={idx}>
                  <h3 className="text-lg font-semibold text-black dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-slate-700 dark:text-slate-300">{item.desc}</p>
                </div>
              ))}
            </section>

  {userType !== "Admin" && (
  <section className="mt-12 border rounded-lg p-6 bg-white/70 dark:bg-slate-800/70 shadow">
    <h2 className="text-xl font-semibold text-[#CDA301] mb-2">Syllabus</h2>

    {program && syllabusTitle && (
      <p className="text-slate-700 dark:text-slate-300 mb-4">
        <strong>{program}</strong> – {syllabusTitle}
      </p>
    )}

    {syllabusData.length > 0 ? (
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-gray-300 text-sm text-left">
          <thead className="bg-gray-100 dark:bg-slate-700 text-black dark:text-white">
            <tr>
              <th className="border px-4 py-2">Subject & Topics</th>
            </tr>
          </thead>
          <tbody>
            {syllabusData.map((subject, index) => (
              <React.Fragment key={subject._id || index}>
                <tr className="bg-white dark:bg-slate-800">
                  <td className="border px-4 py-2 font-medium">{subject.name}</td>
                </tr>
                {subject.topics && subject.topics.length > 0 && (
                  <tr className="bg-white dark:bg-slate-800">
                    <td className="border px-4 py-2">
                      <ul className="list-disc list-inside space-y-1">
                        {subject.topics.map((topic, idx) => (
                          <li key={idx}>{topic}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    ) : (
      <div className="text-gray-500">Loading syllabus...</div>
    )}
  </section>
)}





            {/* OMR Sheet Section */}
            {/* OMR Sheet Section */}
            <section className="mt-12">
              <h2 className="text-xl font-semibold text-black mb-4">OMR-SHEET</h2>
              <p className="text-slate-700 dark:text-slate-300 mb-6">
                This image provides a clear depiction of the OMR Answer Sheet used during the examination.
                Candidates will record all responses by correctly bubbling the corresponding choices.
                The sheet is also used for filling in personal details, such as the Roll Number,
                making familiarity with its layout essential prior to the test.
              </p>
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="relative w-full max-w-xs   border rounded shadow-md">
                  <img
                    src="/pdfs/omrtham.png"
                    alt="OMR Preview"
                    className="rounded-md w-full "
                  />
                  <button
                    onClick={() => openPDFModal("/pdfs/omr.pdf")}
                    className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-200"
                  >
                    <FaEye className="text-gray-700" />
                  </button>
                </div>
              </div>
            </section>

            {/* Handbook Section */}
            <section className="mt-12">
              <h2 className="text-xl font-semibold text-black mb-4">HANDBOOK</h2>
              <p className="text-slate-700 dark:text-slate-300 mb-6">
                Upon registration, participants receive the Legal Olympiad Handbook, an essential guide for the competition.
                This comprehensive resource delivers necessary information, including the official exam structure,
                specific instructions on how to appear for the test, and all other important rules and details needed for preparation.
              </p>
              <div className="flex flex-col md:flex-row gap-6 items-center">
                {[1, 2].map((n) => (
                  <div key={n} className="relative w-full max-w-xs border rounded shadow-md">
                    <img
                      src={`/pdfs/handbook${n === 2 ? "2" : "tham"}.png`}
                      alt={`Handbook Preview ${n}`}
                      className="rounded-md w-xs "
                    />
                    <button
                      onClick={() => openPDFModal("/pdfs/handbook.pdf")}
                      className="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-200"
                    >
                      <FaEye className="text-gray-700" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </section>
      </main>

      {/* Fullscreen PDF Modal */}
      {showPDFModal && selectedPDF && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col w-screen h-screen">
          <div className="flex justify-end p-4">
            <button
              onClick={closePDFModal}
              className="text-white text-2xl hover:text-red-500"
              title="Close"
            >
              <FaTimes />
            </button>
          </div>
          <div className="flex-1 overflow-hidden">
            <iframe
              src={selectedPDF}
              className="w-full h-full"
              title="PDF Fullscreen Viewer"
            />
          </div>
          <div className="absolute bottom-6 right-6">
            <a
              href={selectedPDF}
              download
              className="bg-[#CDA301] hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded shadow-md transition"
            >
              <FaDownload className="inline mr-2" />
              Download PDF
            </a>
          </div>
        </div>
      )}

      {/* Footer Full Width */}
      <footer className="w-full bg-gray-100 border-t border-gray-300 text-center py-12 mt-auto">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-lg font-medium text-gray-700 mb-1">ENROLL NOW FOR</h2>
          <h1 className="text-2xl md:text-3xl font-bold text-yellow-600 mb-2">
            LEGAL OLYMPIAD 2025
          </h1>
          <p className="text-gray-500 mb-6">Save the Date: Nov 9, 2025</p>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold shadow-md transition">
            Pay Now
          </button>
        </div>
      </footer>
    </div>
  );
}


























































































































  // form on userType

// {userType === "Student" && (
//   <div>
//     {/* Render Student Form */}
//     <h2 className="text-xl font-semibold mb-4">Student Registration</h2>
//     {/* ...form fields... */}
//   </div>
// )}

// {userType === "College" && (
//   <div>
//     {/* Render College Form */}
//     <h2 className="text-xl font-semibold mb-4">College Registration</h2>
//     {/* ...form fields... */}
//   </div>
// )}

// {userType === "Professional" && (
//   <div>
//     {/* Render Professional Form */}
//     <h2 className="text-xl font-semibold mb-4">Professional Registration</h2>
//     {/* ...form fields... */}
//   </div>
// )}
