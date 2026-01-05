// src/components/HeroSection.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const navigate = useNavigate();

  const handleFindMatch = () => {
    navigate("/matchmaker");
  };

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-100 via-white to-purple-100 text-center px-4">
      <h1 className="text-4xl sm:text-6xl font-bold mb-4 text-gray-800">
        Exchange Skills. Grow Together.
      </h1>
      <p className="text-lg sm:text-xl text-gray-600 mb-6 max-w-2xl">
        SkillSwap connects you with others to teach and learn skills through real-time matching.
      </p>
      <button
        onClick={handleFindMatch}
        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition duration-300 text-lg"
      >
        Find a Match
      </button>
    </section>
  );
}

export default HeroSection;
