// src/pages/HomePage.js
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-indigo-50 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse bottom-10 right-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto px-6 text-center relative z-10"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
          <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            SkillSwap
          </span>{" "}
          — Trade <span className="text-indigo-600">Skills</span>, Not Time.
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Connect with learners and teachers. Share your expertise and learn
          something new in return.
        </p>

        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Link
            to="/skills"
            className="px-6 py-3 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition duration-300 shadow-lg hover:shadow-xl"
          >
            🚀 Explore Skills
          </Link>
          <Link
            to="/matchmaking"
            className="px-6 py-3 rounded-full border border-indigo-600 text-indigo-600 font-medium hover:bg-indigo-50 transition duration-300 shadow-md"
          >
            🔍 Find Matches
          </Link>
        </div>

        {/* Optional Illustration */}
        <motion.img
          src="https://illustrations.popsy.co/white/work-from-home.svg"
          alt="Skill Sharing"
          className="mt-12 max-w-md mx-auto drop-shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        />
      </motion.div>
    </section>
  );
}
