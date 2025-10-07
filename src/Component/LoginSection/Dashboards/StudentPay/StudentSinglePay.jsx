import { useLocation, useNavigate } from "react-router-dom";
import { IoArrowBack } from 'react-icons/io5';
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function StudentSinglePay() {
    const location = useLocation();
    const navigate = useNavigate();

    const [includeHandbook, setIncludeHandbook] = useState(false);
    const baseFee = 500;
    const handbookFee = 300;
    const totalFee = includeHandbook ? baseFee + handbookFee : baseFee;

    const handleCheckboxChange = () => {
        setIncludeHandbook(!includeHandbook);
        toast.info(
            !includeHandbook
                ? "Handbook added. ₹300 included in total."
                : "Handbook removed. ₹300 deducted from total."
        );
    };

    const handlePay = () => {
        toast.success(`Proceeding to payment of ₹${totalFee}`);
    };

    return (
        <div
            className="relative min-h-screen flex flex-col items-center justify-center bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: "url('/Logosection/paymenthome.png')" }}
        >
            <button
                onClick={() => navigate(-1)}
                className="absolute top-6 left-3 text-black "
                aria-label="Go back"
            >
                <IoArrowBack size={30} />
            </button>


            <ToastContainer position="top-right" autoClose={2000} />

            {/* Left Cartoon */}
            <img
                src="/Logosection/boycartoon.png"
                alt="boy cartoon"
                className="absolute left-4 top-35 w-28 md:w-40 lg:w-48 animate-bounce-slow"
            />

            {/* Right Cartoon */}
            <img
                src="/Logosection/girlcartoon.png"
                alt="girl cartoon"
                className="absolute right-4 top-35 w-28 md:w-40 lg:w-48 animate-bounce-slow"
            />

            {/* Main Card */}
            <div className="   backdrop-blur-xs  w-full max-w-2xl p-8 text-center">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                    Legal Olympiad 2025
                </h1>
                <p className="text-gray-700 mt-2 text-sm md:text-base">
                    The Registration fee for the Legal Olympiad Examination is <span className=" text-black font-semibold">₹500 </span>per
                    student.
                </p>


                



                <div className="bg-gray-100/60 backdrop-blur-sm border border-gray-200 rounded-xl py-4 px-6 mt-6">
                    <p className="text-sm text-gray-500 font-medium">Total Fee Payable</p>
                    <h2 className="text-3xl font-semibold text-gray-900 mt-1">
                        ₹ {totalFee}
                    </h2>
                </div>

                <div className="flex items-center justify-center mt-5 space-x-2">
                    <input
                        type="checkbox"
                        id="handbook"
                        checked={includeHandbook}
                        onChange={handleCheckboxChange}
                        className="w-4 h-4 accent-yellow-500"
                    />
                    <label
                        htmlFor="handbook"
                        className="text-gray-800 text-sm md:text-base font-medium"
                    >
                        Include Handbook
                    </label>
                </div>

                <p className="text-gray-700 text-xs md:text-sm mt-3 mx-auto leading-relaxed w-[85%] md:w-[80%] text-center">
                    For only <span className="font-semibold text-black">₹300</span>, you get the essential
                    guide to success: The LegalIO Handbook, featuring exam directions, sample
                    papers, and the complete syllabus.
                </p>


                <button
                    onClick={handlePay}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold w-full py-3 mt-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                >
                    Pay ₹ {totalFee}
                </button>
            </div>
        </div>
    );
}
