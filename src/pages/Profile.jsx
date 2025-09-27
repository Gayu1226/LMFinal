// src/pages/Profile.jsx
import React from "react";
import Navbar from "../pages/Navbar";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-green-300 to-green-400">
      <Navbar />
      <div className="flex justify-center items-center h-[80vh]">
        <div className="w-[400px] bg-white shadow-xl rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold text-green-600 mb-4">Profile</h2>
          <p className="text-gray-700 mb-2">
            <strong>Email:</strong> {user?.email}
          </p>
          <p className="text-gray-700">
            <strong>Password:</strong> {user?.password}
          </p>
        </div>
      </div>
    </div>
  );
}
