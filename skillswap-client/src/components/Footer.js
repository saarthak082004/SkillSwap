// src/components/Footer.js
import React from "react";
export default function Footer(){
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-6xl mx-auto px-4 py-6 text-center">
        © {new Date().getFullYear()} SkillSwap — Trade skills, not time.
      </div>
    </footer>
  );
}
