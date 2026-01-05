// src/components/Navbar.js
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth } from "../utils/firebase";
import { useAuthState } from "react-firebase-hooks/auth";

export default function Navbar() {
  const [user] = useAuthState(auth);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (p) => (location.pathname === p ? "text-indigo-600 font-semibold" : "text-gray-700");

  const handleLogout = async () => {
    if (confirm("Logout?")) {
      await auth.signOut();
      navigate("/");
    }
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-indigo-600">SkillSwap</Link>

        <div className="flex items-center gap-6">
          <Link className={isActive("/")} to="/">Home</Link>
          <Link className={isActive("/skills")} to="/skills">Skills</Link>
          <Link className={isActive("/matchmaking")} to="/matchmaking">Match</Link>
          <Link className={isActive("/blog")} to="/blog">Blog</Link>
        </div>

        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link to="/login" className="px-3 py-1 border border-indigo-600 text-indigo-600 rounded">Login</Link>
              <Link to="/signup" className="px-3 py-1 bg-indigo-600 text-white rounded">Sign up</Link>
            </>
          ) : (
            <>
              <Link to="/profile" className="px-3 py-1 border border-green-600 text-green-600 rounded">My Profile</Link>
              <button onClick={handleLogout} className="px-3 py-1 bg-red-500 text-white rounded">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
