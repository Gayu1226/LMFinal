// src/components/Header.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaBus } from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-cura-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      {/* Logo + App Name */}
      <div className="flex items-center gap-3">
        <FaBus className="text-3xl" />
        <span className="text-2xl font-bold">Bus ETA Predictor</span>
      </div>

      {/* Navigation */}
      <nav className="flex gap-4">
        <Link
          to="/login"
          className="px-4 py-2 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-4 py-2 rounded-lg bg-white text-black font-semibold hover:bg-gray-300 transition"
        >
          Sign Up
        </Link>
      </nav>
    </header>
  );
};

export default Header;
