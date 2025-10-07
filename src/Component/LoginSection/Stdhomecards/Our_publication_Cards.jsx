import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoArrowBack } from 'react-icons/io5';
import { useLocation } from 'react-router-dom';
export default function Our_publication_Cards() {
    const location = useLocation();
    const navigate = useNavigate();

    const handleNavigate = (path) => {
        navigate(path);
    };

    return (
        <div className="min-h-screen bg-gray-100 py-16 px-4 md:px-10">
            {/* Back Arrow Button */}
            <button
                onClick={() => navigate(-1)}
                className="absolute top-20 left-4 text-gray-600 hover:text-gray-900 transition"
                aria-label="Go back"
            >
                <IoArrowBack size={24} />
            </button>




            {/* Title */}
            <div className="text-center mb-12">
                <h2 className="text-4xl font-extrabold text-gray-800 tracking-tight">
                    Our Publications
                </h2>
                <p className="text-gray-500 mt-2 text-lg">
                    Explore insights into India’s evolving digital data landscape
                </p>
            </div>

            {/* Card Container */}
            <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">

                {/* Card 1 */}
                <div
                    onClick={() => handleNavigate('/stdpodcast')}
                    className="cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-1"
                >
                    <img
                        src="/Logosection/demo1.png"
                        alt="Data Privacy"
                        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-6 space-y-2">
                        <h3 className="text-2xl font-semibold text-gray-900">
                            The Digital Personal Data Protection Act
                        </h3>
                        <p className="text-gray-600 text-base">
                            The Digital Personal Data Protection Act: India’s Brave New Surveillance Architecture
                        </p>
                    </div>
                </div>

                {/* Card 2 */}
                <div
                    onClick={() => handleNavigate('/stdourpublication')}
                    className="cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-1"
                >
                    <img
                        src="/Logosection/demo1.png"
                        alt="Children's Data"
                        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-6 space-y-2">
                        <h3 className="text-2xl font-semibold text-gray-900">
                            THE SCOPE OF DIGITAL PROTECTION
                        </h3>
                        <p className="text-gray-600 text-base">
                            Why protecting kids online could normalize invasive age checks for everyone.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
