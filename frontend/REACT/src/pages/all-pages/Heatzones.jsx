// src/pages/all-pages/Heatzones.jsx
import React from "react";
import { NavLink, Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import Navbar from "../../components/Navbar"; // ✅ Added Navbar like other pages

export default function Heatzones() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* ✅ Fixed Top Navbar */}
      <Navbar />

      {/* Layout with Sidebar + Main */}
      <div className="flex pt-20">
        {/* Sidebar (same style as AllComplaints & Analytics) */}
        <aside className="w-64 bg-gray-200 p-6 flex flex-col space-y-6 h-screen sticky top-20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-black" />
            <span className="bg-green-100 px-3 py-1 rounded text-sm font-bold">
              ADMIN
            </span>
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
            <NavLink
              to="/all-pages/AllComplaints"
              className="text-gray-600 hover:text-black px-4 py-2"
            >
              All Complaints
            </NavLink>
            <NavLink
              to="/all-pages/ManageComplaints"
              className="text-gray-600 hover:text-black px-4 py-2"
            >
              Manage Complaints
            </NavLink>
           
            <NavLink
              to="/all-pages/Analytics"
              className="text-gray-600 hover:text-black px-4 py-2"
            >
              Analytics
            </NavLink>
           
            <NavLink
              to="/all-pages/Feedbacks"
              className="text-gray-600 hover:text-black px-4 py-2"
            >
              Feedbacks
            </NavLink>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Header */}
          <header className="bg-gradient-to-r from-teal-600 to-cyan-500 text-white px-6 py-4 rounded-lg mb-6">
            <h1 className="text-2xl font-bold">Heatzones</h1>
          </header>

          {/* Content */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">Complaint Hotspots</h2>
            <div className="flex justify-around items-center h-40">
              <MapPin className="text-red-500 w-10 h-10" />
              <MapPin className="text-yellow-500 w-10 h-10" />
              <MapPin className="text-green-500 w-10 h-10" />
            </div>
            <p className="text-gray-600 mt-4 text-center">
              Map integration can be added here.
            </p>
          </div>

          {/* Back link */}
          <div className="mt-6">
            <Link
              to="/all-pages/DashboardDetails"
              className="text-blue-600 hover:underline"
            >
              ⬅ Back to Dashboard
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
