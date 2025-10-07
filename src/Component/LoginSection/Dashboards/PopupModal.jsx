// components/PopupModal.js
import React from "react";
import { IoClose } from "react-icons/io5";

export default function PopupModal({ show, onClose }) {
  if (!show) return null;


  return (
    <>
      {/* Blur Background */}
      <div className="fixed inset-0  backdrop-blur-sm bg-black/20 z-40" />

      {/* Popup Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="relative bg-gray-100 rounded-lg shadow-lg w-[90%] max-w-sm pb-5 text-center z-50">
          {/* Close Icon */}
          <button
            className="absolute top-3 right-3 text-gray-600 hover:text-black"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>

          {/* Logo */}
          <div className="absolute top-3 left-3">
            <img
              src="/Logosection/OLlogo.png"
              alt="Logo"
              className="h-10 w-auto"
            />
          </div>

          {/* Image */}
          <img
            src="/Logosection/dashpopup.png"
            alt="Popup"
            className="mx-auto w-60 h-60 object-contain mt-8"
          />

          {/* Heading */}
          <h2 className="text-xl font-semibold text-yellow-600">
            Welcome to Legal Olympiad
          </h2>

          {/* Close Button */}
          <button
            className="mt-6 px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-800 font-medium"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
}
