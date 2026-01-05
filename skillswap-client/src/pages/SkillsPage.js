// src/pages/SkillsPage.js
import React from "react";
import { SKILLS } from "../data/skills";

export default function SkillsPage(){
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Available Skills</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {SKILLS.map(s=>(
          <div key={s.id} className="bg-white rounded border p-4">
            <div className="font-semibold">{s.name}</div>
            <div className="text-sm text-gray-600 mt-1">Swap and learn with the community.</div>
          </div>
        ))}
      </div>
    </div>
  );
}
