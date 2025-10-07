// import React from "react";

// export default function WhylegalO() {
//   return (
//     <div className="min-h-screen bg-white  w-full text-gray-800">
//       {/* Title Section */}
//       <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center text-gray-900">
//         Why LegalO?
//       </h1>
//       <p className="italic text-center text-gray-600 mb-8">“यतो धर्मस्ततो जयः”</p>

     
//       {/* Intro Block */}
//         <div className="mb-12">
//           <h2 className="text-xl md:text-2xl sm:px-10 md:px-20  font-semibold text-gray-900 mb-4">
//             One Vision, Many Stakeholders
//           </h2>
//           <p className="text-gray-700 leading-relaxed sm:px-10 md:px-20 ">
//             The <span className="font-semibold">Legal Olympiad</span> is more than a competition —
//             it’s a movement to reimagine legal education in India. By bridging{" "}
//             <span className="font-medium">knowledge and practice</span>, LegalO brings together{" "}
//             <span className="italic">students, colleges, professionals, and mentors</span> into one
//             ecosystem of growth. Each stakeholder plays a unique role, but all share the same
//             mission:{" "}
//             <span className="font-semibold">
//               to strengthen justice, empower talent, and shape the future of law.
//             </span>
//           </p>
//         </div>

//       {/* Sections */}
//       <div className="space-y-16">
//         {/* Students */}
//         <Section
//           img="/Logosection/forstudent.png"
//           titleBlack="For Students"
//           titleColor="– Discover Your Legal Calling"
//           color="text-green-600"
//           description="Legal education is more than memorizing sections and case laws. It’s about discovering where your strengths lie and how you can create real impact. The Legal Olympiad helps students step beyond academics into practice-driven learning."
//           points={[
//             "Domain Discovery: Explore specializations across Criminal, Corporate, IP, Cyber, Constitutional, and Environmental law etc.",
//             "Skill Development: Strengthen legal reasoning, drafting, advocacy, and policy analysis.",
//             "Guided Growth: Personalized scorecards and mentor clinics with senior advocates, professors, and judges.",
//             "Opportunities: Scholarships, internships, and recognition through publishing in the Young Jurist Compendium.",
//           ]}
//           reverse={false}
//         />

//         {/* Colleges */}
//         <Section
//           img="/Logosection/forcollege.png"
//           titleBlack="For Colleges"
//           titleColor="– Academic Partners in Change"
//           color="text-yellow-600"
//           description="Colleges are the bedrock of India’s legal education system. By partnering with LegalO, institutions provide their students with national-level exposure while positioning themselves as leaders in innovation."
//           points={[
//             "Prestige & Visibility: Be recognized as an official Olympiad partner and elevate your academic profile.",
//             "Student Empowerment: Enable students to compete in a hybrid model spanning campus, regional, and national levels.",
//             "Collaborative Ecosystem: Build networks with legal startups, bar associations, and top law firms.",
//             "Future-Ready Learning: Enrich traditional teaching with practice-oriented competitions and case simulations.",
//           ]}
//           reverse={true}
//         />

//         {/* Professionals */}
//         <Section
//           img="/Logosection/forlaw.png"
//           titleBlack="For Law Professionals"
//           titleColor="– Leadership Through Contribution"
//           color="text-blue-600"
//           description="Law professionals carry the experience that bridges classroom theory with courtroom practice. LegalO provides a platform for professionals to contribute to education while gaining visibility as thought leaders."
//           points={[
//             "Knowledge Sharing: Contribute through lectures, workshops, and evaluation panels.",
//             "Thought Leadership: Gain recognition within India’s evolving legal ecosystem.",
//             "Networking: Connect with institutions, educators, and emerging legal innovators.",
//             "Nation-Building: Shape the justice system by guiding and inspiring the next generation.",
//           ]}
//           reverse={false}
//         />

//         {/* Mentors */}
//         <Section
//           img="/Logosection/forment.png"
//           titleBlack="For Students"
//   titleColor="– Discover Your Legal Calling"
//           color="text-orange-600"
//           description="Mentorship is at the heart of LegalO. Experienced lawyers, judges, and academicians can shape the values, vision, and confidence of aspiring students."
//           points={[
//             "Direct Engagement: Guide students through clinics, Q&A sessions, and feedback forums.",
//             "Legacy Building: Leave a lasting impact by shaping the careers of future advocates and policymakers.",
//             "Recognition: Earn national acknowledgment for your contributions to mentorship.",
//             "Community of Excellence: Join a curated network of distinguished mentors committed to nurturing legal talent.",
//           ]}
//           reverse={true}
//         />
//       </div>

//       {/* Footer */}
//       <div className="w-full text-center mt-20  border-gray-300 pt-10 bg-gray-100">
//         <h2 className="text-lg font-medium text-gray-700 mb-2">ENROLL NOW FOR</h2>
//         <h1 className="text-2xl md:text-3xl font-bold text-yellow-600 mb-2">
//           LEGAL OLYMPIAD 2025
//         </h1>
//         <p className="text-gray-500 mb-6">Save the Date: Nov 8, 2025</p>
//         <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 mb-10 rounded-lg font-semibold shadow-md transition">
//           Pay Now
//         </button>
//       </div>
//     </div>








//   );
// }

// // Section Component
// function Section({ titleBlack, titleColor, description, points, img, reverse, color }) {
//   return (
//     <div
//       className={`flex flex-col md:flex-row items-start gap-8 ${
//         reverse ? "md:flex-row-reverse" : ""
//       }`}
//     >
//       {/* Image */}
//       <div className="md:w-1/2 md:px-10 sm:m-5">
//         <img
//           src={img}
//           alt={titleBlack}
//           className="rounded-lg shadow-md object-cover w-full h-72"
//         />
//       </div>

//       {/* Text */}
//       <div className="md:w-1/2 md:px-10">
//         <h3 className="text-lg md:text-xl font-bold mb-4">
//           {/* Pehla part golden (yellow-600) */}
//           <span className="text-yellow-600">{titleBlack} </span>
//           {/* Dusra part black */}
//           <span className="text-gray-900">{titleColor}</span>
//         </h3>
//         <p className="text-gray-700 leading-relaxed mb-4">{description}</p>
//         <ul className="list-disc list-inside space-y-2 text-gray-700">
//           {points.map((point, idx) => (
//             <li key={idx} className="leading-relaxed">
//               {point}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// } 











export default function WhylegalO() {
  return (
    <div className="min-h-screen bg-white w-full text-gray-800   bg-repeat-y"
    style={{ backgroundImage: "url('/Logosection/clbg.png')" }}
    >
      <div className="max-w-screen-xl mx-auto px-4"
      > 
        {/* Title Section */}
        <h1 className="text-3xl md:text-4xl pt-10 font-bold mb-2 text-center text-[#CDA301]">
          Why LegalO?
        </h1>
        <p className="italic text-center mb-8 text-gray-600 ">“यतो धर्मस्ततो जयः”</p>

        {/* Intro Block */}
        <div className="mb-12">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">
            One Vision, Many Stakeholders
          </h2>
          <p className="text-gray-700 leading-relaxed">
            The <span className="font-semibold">Legal Olympiad</span> is more than a competition —
            it’s a movement to reimagine legal education in India. By bridging{" "}
            <span className="font-medium">knowledge and practice</span>, LegalO brings together{" "}
            <span className="italic">students, colleges, professionals, and mentors</span> into one
            ecosystem of growth. Each stakeholder plays a unique role, but all share the same
            mission:{" "}
            <span className="font-semibold">
              to strengthen justice, empower talent, and shape the future of law.
            </span>
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-16">
          {/* Students */}
          <Section
            img="/Logosection/forstudent.png"
            titleBlack="For Students"
            titleColor="– Discover Your Legal Calling"
            color="text-green-600"
            description="Legal education is more than memorizing sections and case laws. It’s about discovering where your strengths lie and how you can create real impact. The Legal Olympiad helps students step beyond academics into practice-driven learning."
            points={[
              "Domain Discovery: Explore specializations across Criminal, Corporate, IP, Cyber, Constitutional, and Environmental law etc.",
              "Skill Development: Strengthen legal reasoning, drafting, advocacy, and policy analysis.",
              "Guided Growth: Personalized scorecards and mentor clinics with senior advocates, professors, and judges.",
              "Opportunities: Scholarships, internships, and recognition through publishing in the Young Jurist Compendium.",
            ]}
            reverse={false}
          />

          {/* Colleges */}
          <Section
            img="/Logosection/forcollege.png"
            titleBlack="For Colleges"
            titleColor="– Academic Partners in Change"
            color="text-yellow-600"
            description="Colleges are the bedrock of India’s legal education system. By partnering with LegalO, institutions provide their students with national-level exposure while positioning themselves as leaders in innovation."
            points={[
              "Prestige & Visibility: Be recognized as an official Olympiad partner and elevate your academic profile.",
              "Student Empowerment: Enable students to compete in a hybrid model spanning campus, regional, and national levels.",
              "Collaborative Ecosystem: Build networks with legal startups, bar associations, and top law firms.",
              "Future-Ready Learning: Enrich traditional teaching with practice-oriented competitions and case simulations.",
            ]}
            reverse={true}
          />

          {/* Professionals */}
          <Section
            img="/Logosection/forlaw.png"
            titleBlack="For Law Professionals"
            titleColor="– Leadership Through Contribution"
            color="text-blue-600"
            description="Law professionals carry the experience that bridges classroom theory with courtroom practice. LegalO provides a platform for professionals to contribute to education while gaining visibility as thought leaders."
            points={[
              "Knowledge Sharing: Contribute through lectures, workshops, and evaluation panels.",
              "Thought Leadership: Gain recognition within India’s evolving legal ecosystem.",
              "Networking: Connect with institutions, educators, and emerging legal innovators.",
              "Nation-Building: Shape the justice system by guiding and inspiring the next generation.",
            ]}
            reverse={false}
          />

          {/* Mentors */}
          <Section
            img="/Logosection/forment.png"
            titleBlack="For Students"
            titleColor="– Discover Your Legal Calling"
            color="text-orange-600"
            description="Mentorship is at the heart of LegalO. Experienced lawyers, judges, and academicians can shape the values, vision, and confidence of aspiring students."
            points={[
              "Direct Engagement: Guide students through clinics, Q&A sessions, and feedback forums.",
              "Legacy Building: Leave a lasting impact by shaping the careers of future advocates and policymakers.",
              "Recognition: Earn national acknowledgment for your contributions to mentorship.",
              "Community of Excellence: Join a curated network of distinguished mentors committed to nurturing legal talent.",
            ]}
            reverse={true}
          />
        </div>
      </div>

      {/* Separated Footer */}
         <div className="w-full text-center mt-20 border-t border-gray-300 pt-10 bg-gray-100 px-4">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-lg font-medium text-gray-700 mb-2">ENROLL NOW FOR</h2>
        <h1 className="text-2xl md:text-3xl font-bold text-yellow-600 mb-2">
          LEGAL OLYMPIAD 2025
        </h1>
        <p className="text-gray-500 mb-6">Save the Date: Nov 9, 2025</p>
        <button className="bg-yellow-400 mb-10 hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold shadow-md transition">
          Pay Now
        </button>
      </div>
    </div>

    </div>
  );
}

// Section Component (unchanged)
function Section({ titleBlack, titleColor, description, points, img, reverse, color }) {
  return (
    <div
      className={`flex flex-col md:flex-row items-start gap-8 ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Image */}
      <div className="md:w-1/2">
        <img
          src={img}
          alt={titleBlack}
          className="rounded-4xl shadow-md object-cover w-full h-72"
        />
      </div>

      {/* Text */}
      <div className="md:w-1/2">
        <h3 className="text-lg md:text-xl font-bold mb-4">
          <span className="text-yellow-600">{titleBlack} </span>
          <span className="text-gray-900">{titleColor}</span>
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4">{description}</p>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {points.map((point, idx) => (
            <li key={idx} className="leading-relaxed">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
