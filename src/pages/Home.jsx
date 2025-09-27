// src/pages/Home.jsx
import React from "react";
import Navbar from "./Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400">
      <Navbar />
      <div className="flex justify-center items-center h-[80vh]">
        <div className="w-[500px] bg-white shadow-xl rounded-2xl p-8 text-center">
          <h1 className="text-4xl font-bold text-purple-600 mb-4">
            Welcome to Smart Bus Tracker 🚍
          </h1>
          <p className="text-gray-600 mb-6">
            Explore buses, routes, and ETA predictions on the map.
          </p>
        </div>
      </div>
    </div>
  );
}
