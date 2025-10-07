import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoArrowBack } from 'react-icons/io5';

export default function OurPublication() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-amber-100 py-10 px-4 md:px-8 lg:px-16 flex justify-center items-start">
      {/* Back Arrow Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-20 left-4 text-gray-600 hover:text-gray-900 transition"
        aria-label="Go back"
      >
        <IoArrowBack size={24} />
      </button>

      <div className="w-full max-w-5xl bg-white shadow-xl rounded-xl p-8 md:p-12 space-y-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Our Publications</h1>

        {/* INTRODUCTION */}
        <div className="space-y-6 text-justify text-gray-800">
          <h2 className="text-xl font-semibold text-gray-800">INTRODUCTION</h2>
          <p>
            In an era where data flows like a digital bloodstream, India's Digital Personal Data Protection Act, 2023 has emerged as a guardian, introduced on August 11, 2023, to protect personal information while allowing legal data processing. This Act is grounded in the Supreme Court’s historic recognition of privacy as a fundamental right, incorporating constitutional principles into a contemporary structure designed to tackle the risks of uncontrolled data misuse.
          </p>

          <h2 className="text-xl font-semibold text-gray-800">THE SCOPE OF DIGITAL PROTECTION</h2>
          <p>
            The DPDP Act's realization is linked to the landmark case K.S. Puttaswamy (Retd.) v. Union of India (2017), where a nine-judge bench unanimously ruled that privacy is a core part of Article 21's right to life and liberty. This decision overturned earlier rulings like M.P. Sharma (1954) and Kharak Singh (1962), establishing a three-part test for privacy intrusions: legality, a legitimate state objective, and proportionality. This ruling sparked discussions on data protection, emphasizing the importance of informational privacy in the context of new technologies. The 2018 case, Puttaswamy v. Union of India, examined the Aadhaar Act through this lens, with a five-judge panel striking down provisions that required mandatory biometric linkage for services such as banking and mobile numbers, citing them as disproportionate and violating privacy.
          </p>

          <p>
            A key aspect of the DPDP Act is the doctrine of instrumentality, which expands the definition of "State" under Section 2(zb) to include entities under Article 12 of the Constitution  governments and their associated bodies. This concept, developed through cases like Ajay Hasia v. Khalid Mujib (1981), evaluates control, funding, and public function to determine if a body acts as a State entity. In the context of the act, State governments are considered Data Fiduciaries (Section 2(i)), subject to obligations like consent (Section 6) and data minimization but with exemptions for legitimate uses (Section 7), such as providing subsidies or conducting law enforcement.
          </p>

          <p>
            In practical terms, consider a state welfare program distributing subsidies based on digitized beneficiary data. Under Section 7(b), this data can be processed without new consent if it comes from prior voluntary disclosure, balancing efficiency with privacy protection. However, the concerns raised in the 2018 judgment remain relevant, as unchecked data sharing between departments could lead to profiling, as seen with Aadhaar's metadata retention, which was ruled invalid for failing data protection standards. Another example is a telemedicine app, which requires explicit consent for health data but not for phone contacts, directly reflecting the informational autonomy recognized in the 2017 ruling.
          </p>

          <p>
            Analytically, the Act introduces the concept of "digital by design" compliance (Section 2(m)) and establishes the Data Protection Board (Section 18) for oversight. Yet, exemptions under Section 17 for state security raise concerns about surveillance and may conflict with proportionality. While empowering Data Principals with rights like correction (Section 12) and withdrawal (Section 6(4)), the Act also imposes duties (Section 15), promoting responsible data management.
          </p>

          <p>
            The Data Protection Board of India, set up under Chapter V of the Act, functions as an independent body to ensure compliance, investigate breaches, and use civil court-like powers during inquiries. Chapter VII allows appeals against Board decisions to an Appellate Tribunal, while encouraging alternate dispute resolution through mediation or voluntary undertakings that halt further proceedings upon acceptance. In conclusion, the DPDP Act strengthens the fortress of privacy by integrating the insights from Puttaswamy and the doctrine of instrumentality, harmonizing individual rights with state needs. As India continues to digitize, its success depends on strong implementation, so as not to proportionality remain just on paper.
          </p>

          <h2 className="text-xl font-semibold text-gray-800">Comparative Analysis: DPDP Act, 2023 vs. GDPR – Insights from ECJ's VS Case</h2>
          <p>
            India’s Digital Personal Data Protection Act, 2023 and the EU's General Data Protection Regulation (GDPR) both emphasize individual privacy through consent-based processing and purpose limitation, despite differences in scope and enforcement.
          </p>

          <p>
            DPDP, focused on digital personal data (Section 2(n)), is similar to GDPR's Article 5(1)(b), limiting processing to specified purposes, as seen in the ECJ's VS v Inspektor (Case C-180/21, 2022) decision, which stated that using data for criminal investigation and then for prosecution constitutes "further processing" under Directive 2016/680, requiring necessity and proportionality  principles also reflected in DPDP's Section 4(2).
          </p>

          <p>
            Similarities include data minimization and rights like access (DPDP Section 11; GDPR Article 15), with both imposing duties on fiduciaries/controllers. However, DPDP's exemptions for state functions (Section 17) are narrower than GDPR's public interest basis (Article 6(1) (e)), which the ECJ applied to lawful prosecutorial defense in VS, allowing data disclosure in civil claims if proportionate. DPDP's Data Protection Board (Section 18) contrasts with GDPR's decentralized supervisory authorities, possibly making enforcement more streamlined but risking centralization. The VS judgment highlights DPDP's alignment with EU standards on repurposing data for criminal use, encouraging Indian courts to apply similar scrutiny for state-led data processing, thus promoting global compatibility while adapting to digital environments.
          </p>

          <h2 className="text-xl font-semibold text-gray-800">CONCLUSION</h2>
          <p>
            In essence, DPDP, strengthens privacy in India by including important rights from the Puttaswamy case and the idea of instrumentality. It also follows international standards like the GDPR by limiting data use to specific purposes and ensuring fairness, as shown in the ECJ's VS ruling. The law gives people more control over their data and makes it easier to enforce rules through the Data Protection Board. This helps balance individual rights with the need for legal data use. If properly carried out, this law will keep up with new technology, stop any misuse, and build trust in a connected world.
          </p>
        </div>
      </div>
    </div>
  );
}
