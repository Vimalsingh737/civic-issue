// src/pages/all-pages/Departments.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import Navbar from "../../components/Navbar"; // same navbar as AllComplaints

export default function Departments() {
  const departments = [
    { name: "Municipality", color: "from-purple-400 to-pink-300" },
    { name: "Panchayat", color: "from-teal-400 to-gray-700" },
    { name: "Public Works Department (PWD)", color: "from-green-400 to-blue-500 via-purple-500" },
    { name: "Health Department", color: "from-red-400 to-purple-300" },
    { name: "Electricity / Energy Department", color: "from-pink-500 via-blue-400 to-cyan-400" },
    { name: "Forest Department", color: "from-red-400 to-pink-500" },
    { name: "Transport", color: "from-orange-500 to-green-500" },
    { name: "Education", color: "from-pink-400 to-yellow-200" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Fixed Top Navbar */}
      <Navbar />

      {/* Layout with Sidebar + Main Content */}
      <div className="flex pt-20">
        {/* Sidebar (same as AllComplaints.jsx) */}
        <aside className="w-64 bg-gray-200 p-6 flex flex-col space-y-6 h-screen sticky top-20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-black" />
            <span className="bg-green-100 px-3 py-1 rounded text-sm font-bold">ADMIN</span>
          </div>

          <nav className="flex flex-col space-y-4 text-lg">
            <NavLink
              to="/all-pages/DashboardDetails"
              className={({ isActive }) =>
                isActive
                  ? "bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold"
                  : "text-gray-600 hover:text-black px-4 py-2"
              }
            >
              Dashboard
            </NavLink>
            <NavLink to="/all-pages/AllComplaints" className="text-gray-600 hover:text-black px-4 py-2">
              All Complaints
            </NavLink>
            <NavLink to="/all-pages/ManageComplaints" className="text-gray-600 hover:text-black px-4 py-2">
              Manage Complaints
            </NavLink>
          
            <NavLink to="/all-pages/Analytics" className="text-gray-600 hover:text-black px-4 py-2">
              Analytics
            </NavLink>
           
            <NavLink to="/all-pages/Feedbacks" className="text-gray-600 hover:text-black px-4 py-2">
              Feedbacks
            </NavLink>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Header (same margin & padding as AllComplaints) */}
          <header className="bg-gradient-to-r from-purple-800 to-gray-800 text-white px-6 py-4 rounded-lg mb-6">
            <h1 className="text-2xl font-bold">Departments</h1>
          </header>

          {/* Departments Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <div
                key={index}
                className={`rounded-xl shadow-md p-6 text-center font-semibold text-black text-lg cursor-pointer transform hover:scale-105 transition-all bg-gradient-to-br ${dept.color}`}
              >
                {dept.name}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
