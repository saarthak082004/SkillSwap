import React from 'react';

const SkillCard = ({ skill, onRequest }) => {
  return (
    <div className="bg-white/5 p-4 rounded-lg text-white flex flex-col justify-between h-full">
      <div>
        <div className="font-bold text-lg">{skill.name}</div>
        <div className="text-sm opacity-80 mt-1">{skill.desc}</div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs text-white/80">Explore</div>
        <button onClick={() => onRequest(skill)} className="px-3 py-2 bg-white text-black rounded">Request Swap</button>
      </div>
    </div>
  );
};

export default SkillCard;