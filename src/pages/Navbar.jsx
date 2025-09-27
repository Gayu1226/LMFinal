// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      {/* Logo / Brand */}
      <div className="text-2xl font-bold text-blue-600">
        Smart Bus Tracker 🚍
      </div>

      {/* Navigation Links */}
      <div className="space-x-6 hidden md:flex">
        <Link
          to="/home"
          className="text-gray-700 hover:text-blue-600 font-medium"
        >
          Home
        </Link>
        <Link
          to="/profile"
          className="text-gray-700 hover:text-blue-600 font-medium"
        >
          Profile
        </Link>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300"
      >
        Logout
      </button>
    </nav>
  );
}
