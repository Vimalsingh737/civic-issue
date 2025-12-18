// src/pages/all-pages/Feedbacks.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";
import Navbar from "../../components/Navbar"; // ✅ Added Navbar

export default function Feedbacks() {
  const feedbacks = [
    { id: 1, user: "Ravi Kumar", message: "Great initiative, roads are improving!", date: "2025-09-01" },
    { id: 2, user: "Anita Sharma", message: "Please fix drainage issues in my area.", date: "2025-09-02" },
    { id: 3, user: "Sunil Das", message: "Quick resolution, very happy!", date: "2025-09-03" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ✅ Fixed Navbar */}
      <Navbar />

      <div className="flex pt-20">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-200 p-6 flex flex-col space-y-6 h-screen sticky top-20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-black" />
            <span className="bg-green-100 px-3 py-1 rounded text-sm font-bold">ADMIN</span>
          </div>

          <nav className="flex flex-col space-y-4 text-lg">
            <NavLink to="/all-pages/DashboardDetails" className={({isActive}) =>
              isActive
                ? "bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold"
                : "text-gray-600 hover:text-black px-4 py-2"
            }>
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
           
            <NavLink to="/all-pages/Feedbacks" className="bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold">
              Feedbacks
            </NavLink>
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6">
          {/* Header */}
          <header className="bg-gradient-to-r from-pink-600 to-red-400 text-white px-6 py-4 rounded-lg mb-6">
            <h1 className="text-2xl font-bold">Feedbacks</h1>
          </header>

          {/* Content */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">User Feedbacks</h2>

            {/* List */}
            <ul className="space-y-4">
              {feedbacks.map(fb => (
                <li key={fb.id} className="border-b border-gray-200 pb-3 last:border-b-0">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">{fb.user}</span>
                    <span className="text-sm text-gray-500">{fb.date}</span>
                  </div>
                  <p className="text-gray-700 mt-1">{fb.message}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Back link */}
          <div className="mt-6">
            <Link to="/all-pages/DashboardDetails" className="text-blue-600 hover:underline">
              ⬅ Back to Dashboard
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
