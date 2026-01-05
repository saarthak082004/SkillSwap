// src/components/SkillsSection.jsx
import React from "react";

const skills = [
  {
    id: 1,
    name: "Web Development",
    description: "HTML, CSS, JavaScript, React, Node.js, MongoDB",
    level: "Intermediate",
  },
  {
    id: 2,
    name: "Graphic Design",
    description: "Photoshop, Illustrator, Canva, Figma",
    level: "Beginner",
  },
  {
    id: 3,
    name: "Video Editing",
    description: "Premiere Pro, CapCut, Filmora",
    level: "Advanced",
  },
  {
    id: 4,
    name: "Python Programming",
    description: "Basics, Data Analysis, Web Scraping",
    level: "Intermediate",
  },
];

function SkillsSection() {
  return (
    <div className="bg-gray-50 min-h-screen px-4 py-12">
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-10">
        Available Skills to Learn or Teach
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {skills.map((skill) => (
          <div key={skill.id} className="bg-white shadow-md rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800">{skill.name}</h3>
            <p className="text-gray-600 mt-2">{skill.description}</p>
            <span className="inline-block mt-4 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
              {skill.level}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillsSection;
