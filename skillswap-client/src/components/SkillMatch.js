import React, { useEffect, useState } from "react";

const dummyUsers = [
  {
    id: 1,
    name: "Aman Sharma",
    teaches: ["React", "C++"],
    learns: ["Node.js", "Python"],
  },
  {
    id: 2,
    name: "Priya Verma",
    teaches: ["Python", "SQL"],
    learns: ["C++", "React"],
  },
  {
    id: 3,
    name: "Raj Patel",
    teaches: ["Java", "Data Structures"],
    learns: ["SQL", "React"],
  },
];

const currentUser = {
  id: 999,
  name: "You",
  teaches: ["C++", "React"],
  learns: ["Python", "SQL"],
};

const SkillMatch = () => {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const matched = dummyUsers.filter((user) => {
      const teachesYouWant = user.teaches.some((skill) =>
        currentUser.learns.includes(skill)
      );
      const learnsYouTeach = user.learns.some((skill) =>
        currentUser.teaches.includes(skill)
      );
      return teachesYouWant && learnsYouTeach;
    });

    setMatches(matched);
  }, []);

  const handleSwapRequest = (user) => {
    alert(`Swap request sent to ${user.name}`);
    // 🔐 Later connect to Firebase
  };

  return (
    <div className="max-w-6xl mx-auto p-6 pt-24">
      <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
        🔁 Skill Match Recommendations
      </h2>

      {matches.length === 0 ? (
        <p className="text-center text-gray-600">
          😔 No perfect skill swaps found yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((user) => (
            <div
              key={user.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 transition hover:scale-[1.02]"
            >
              <h3 className="text-xl font-semibold text-blue-500">
                {user.name}
              </h3>
              <p className="mt-2">
                <span className="font-medium">Teaches:</span>{" "}
                {user.teaches.join(", ")}
              </p>
              <p>
                <span className="font-medium">Wants to Learn:</span>{" "}
                {user.learns.join(", ")}
              </p>
              <button
                onClick={() => handleSwapRequest(user)}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Request Swap
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillMatch;
