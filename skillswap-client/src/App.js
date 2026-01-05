// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ Correct path - tumhari file "src/context/AuthContext.js" me hai
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import SkillsPage from "./pages/SkillsPage";
import MatchmakingPage from "./pages/MatchmakingPage";
import BlogPage from "./pages/BlogPage";
import MyProfile from "./pages/MyProfile";
import ChatPage from "./pages/ChatPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/matchmaking" element={<MatchmakingPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/profile" element={<MyProfile />} />
              <Route path="/chat/:id" element={<ChatPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
