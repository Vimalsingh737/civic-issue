// src/pages/all-pages/DashboardDetails.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Navbar from "../../components/Navbar";
import IndiaMap from "../../components/IndiaMap";   // ✅ import IndiaMap

export default function DashboardDetails() {
  const trendData = [
    { name: "Jan", complaints: 50 },
    { name: "Feb", complaints: 60 },
    { name: "Mar", complaints: 105 },
    { name: "Apr", complaints: 140 },
    { name: "May", complaints: 200 },
    { name: "Jun", complaints: 300 },
  ];

  const categoryData = [
    { name: "Roads", value: 70 },
    { name: "Sanitation", value: 50 },
    { name: "Water", value: 40 },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex pt-20">
        {/* Sidebar */}
        <aside className="w-64 bg-white p-6 flex flex-col space-y-6 h-screen sticky top-20 border-r border-gray-200">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-black"></div>
            <span className="font-bold text-gray-900">ADMIN</span>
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
        <main className="flex-1 p-6 overflow-x-auto">
          {/* Header */}
          <header className="bg-blue-600 text-white px-6 py-4 rounded-t-lg mb-6">
            <h1 className="text-3xl font-bold">Dashboard</h1>
          </header>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-purple-500 text-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-3xl font-bold">1,200</h3>
              <p>Total Complaints</p>
            </div>
            <div className="bg-yellow-400 text-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-3xl font-bold">450</h3>
              <p>Pending</p>
            </div>
            <div className="bg-green-500 text-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-3xl font-bold">620</h3>
              <p>Resolved</p>
            </div>
            <div className="bg-blue-500 text-white p-6 rounded-lg shadow-md text-center">
              <h3 className="text-3xl font-bold">130</h3>
              <p>New</p>
            </div>
          </div>

          {/* Charts & Map */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* Complaint Trends */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">Complaint Trends</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="complaints" stroke="#4F46E5" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Complaints by Location - replaced with IndiaMap */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">Complaints by Location</h3>
              <IndiaMap />   {/* ✅ Interactive Map */}
            </div>
          </div>

          {/* Complaints by Category */}
          <div className="bg-white rounded-lg shadow-md mt-8 p-6">
            <h3 className="text-lg font-semibold mb-4">Complaints by Category</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </main>
      </div>
    </div>
  );
}
