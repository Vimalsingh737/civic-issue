// src/pages/all-pages/AllComplaints.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function AllComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilterType, setDateFilterType] = useState("All");
  const [dateFilterValue, setDateFilterValue] = useState("All");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/complaints");
      const dataWithPhoto = res.data.map((c) => ({
        ...c,
        photo_url: c.photo_url || `http://localhost:5000/api/complaints/${c.complaint_id}/photo`,
        Priority: c.Priority || "Medium",
        chat: c.chat || "No description",
      }));
      setComplaints(dataWithPhoto);
      setFiltered(dataWithPhoto);
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  // Filtering logic
  useEffect(() => {
    let data = complaints;

    if (categoryFilter !== "All") {
      data = data.filter((c) => c.category === categoryFilter);
    }
    if (statusFilter !== "All") {
      data = data.filter((c) => c.complaint_status === statusFilter);
    }
    if (dateFilterType !== "All" && dateFilterValue !== "All") {
      data = data.filter((c) => {
        const d = new Date(c.uploaded_at);

        if (dateFilterType === "Week") {
          const oneJan = new Date(d.getFullYear(), 0, 1);
          const numberOfDays = Math.floor((d - oneJan) / (24 * 60 * 60 * 1000));
          const week = Math.ceil((d.getDay() + 1 + numberOfDays) / 7);
          return dateFilterValue.includes(`Week ${week}, ${d.getFullYear()}`);
        }
        if (dateFilterType === "Month") {
          return d.toLocaleString("en-GB", { month: "short", year: "numeric" }) === dateFilterValue;
        }
        if (dateFilterType === "Year") {
          return d.getFullYear().toString() === dateFilterValue;
        }
        return true;
      });
    }

    setFiltered(data);
  }, [categoryFilter, statusFilter, dateFilterType, dateFilterValue, complaints]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusBadge = (status) => {
    let color = "bg-gray-400";
    if (status === "Pending") color = "bg-red-500";
    else if (status === "In Progress") color = "bg-yellow-500";
    else if (status === "Resolved") color = "bg-green-500";

    return (
      <span className={`${color} text-white px-4 py-1 rounded-full text-sm font-semibold whitespace-nowrap`}>
        {status}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    let color = "bg-gray-400";
    if (priority === "High") color = "bg-red-500";
    else if (priority === "Medium") color = "bg-yellow-500";
    else if (priority === "Low") color = "bg-green-500";

    return (
      <span className={`${color} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
        {priority}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex pt-20">
        <aside className="w-64 bg-gray-200 p-6 flex flex-col space-y-6 h-screen sticky top-20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-black" />
            <span className="bg-green-100 px-3 py-1 rounded text-sm font-bold">ADMIN</span>
          </div>

          <nav className="flex flex-col space-y-4 text-lg">
            <NavLink to="/all-pages/DashboardDetails" className={({ isActive }) =>
              isActive ? "bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold" : "text-gray-600 hover:text-black px-4 py-2"}>Dashboard</NavLink>
            <NavLink to="/all-pages/AllComplaints" className={({ isActive }) =>
              isActive ? "bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold" : "text-gray-600 hover:text-black px-4 py-2"}>All Complaints</NavLink>
            <NavLink to="/all-pages/ManageComplaints" className={({ isActive }) =>
              isActive ? "bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold" : "text-gray-600 hover:text-black px-4 py-2"}>Manage Complaints</NavLink>
            <NavLink to="/all-pages/Analytics" className={({ isActive }) =>
              isActive ? "bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold" : "text-gray-600 hover:text-black px-4 py-2"}>Analytics</NavLink>
            <NavLink to="/all-pages/Feedbacks" className={({ isActive }) =>
              isActive ? "bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold" : "text-gray-600 hover:text-black px-4 py-2"}>Feedbacks</NavLink>
          </nav>
        </aside>

        <main className="flex-1 p-6 overflow-x-auto">
          <header className="bg-gradient-to-r from-indigo-900 to-blue-800 text-white px-6 py-4 rounded-lg mb-6">
            <h1 className="text-2xl font-bold">All Complaints</h1>
          </header>

          <div className="bg-white rounded-lg shadow-md overflow-x-auto p-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 text-left text-gray-600">
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Photo</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Uploaded At</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Description</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.complaint_id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{c.complaint_id}</td>
                    <td className="px-4 py-3">
                      <a href={c.photo_url} target="_blank" rel="noopener noreferrer">
                        <img
                          src={c.photo_url || "https://via.placeholder.com/80"}
                          alt="Complaint"
                          className="w-20 h-20 object-cover rounded cursor-pointer"
                        />
                      </a>
                    </td>
                    <td className="px-4 py-3">{c.name || "-"}</td>
                    <td className="px-4 py-3">{c.category || "-"}</td>
                    <td className="px-4 py-3">{getStatusBadge(c.complaint_status)}</td>
                    <td className="px-4 py-3">
                      {c.address || "-"}
                      {c.latitude && c.longitude && (
                        <a
                          href={`https://www.google.com/maps?q=${c.latitude},${c.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline ml-2"
                        >
                          View Location
                        </a>
                      )}
                    </td>
                    <td className="px-4 py-3">{formatDate(c.uploaded_at)}</td>
                    <td className="px-4 py-3">{getPriorityBadge(c.Priority)}</td>
                    <td className="px-4 py-3">{c.chat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
