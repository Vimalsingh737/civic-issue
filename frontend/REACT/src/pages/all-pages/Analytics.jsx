// src/pages/all-pages/Analytics.jsx
import React from "react";
import { NavLink, Link } from "react-router-dom";
import Navbar from "../../components/Navbar"; // ✅ same Navbar as AllComplaints
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function Analytics() {
  const data = [
    { month: "Jan", complaints: 120 },
    { month: "Feb", complaints: 200 },
    { month: "Mar", complaints: 150 },
    { month: "Apr", complaints: 220 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ✅ Fixed Top Navbar */}
      <Navbar />

      {/* Layout with Sidebar + Main */}
      <div className="flex pt-20">
        {/* Sidebar (same as AllComplaints.jsx) */}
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
              className="bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold"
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
          {/* Page Header (same spacing style as AllComplaints.jsx) */}
          <header className="bg-gradient-to-r from-yellow-500 to-orange-400 text-white px-6 py-4 rounded-lg mb-6">
            <h1 className="text-2xl font-bold">Analytics</h1>
          </header>

          {/* Chart Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">Complaints Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="complaints"
                  stroke="#F59E0B"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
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
