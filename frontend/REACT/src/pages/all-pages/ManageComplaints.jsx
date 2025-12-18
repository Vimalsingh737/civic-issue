import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function ManageComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilterType, setDateFilterType] = useState("All");
  const [dateFilterValue, setDateFilterValue] = useState("All");

  const [availableWeeks, setAvailableWeeks] = useState([]);
  const [availableMonths, setAvailableMonths] = useState([]);
  const [availableYears, setAvailableYears] = useState([]);

  useEffect(() => {
    fetchComplaints();
    const interval = setInterval(fetchComplaints, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/complaints");
      const data = res.data.filter(c => c.complaint_status?.toLowerCase() !== "resolved");
      setComplaints(data);
      setFiltered(data);

      // Compute filters
      const weeks = new Set();
      const months = new Set();
      const years = new Set();

      data.forEach((c) => {
        if (!c.uploaded_at) return;
        const d = new Date(c.uploaded_at);
        const oneJan = new Date(d.getFullYear(), 0, 1);
        const numberOfDays = Math.floor((d - oneJan) / (24 * 60 * 60 * 1000));
        const week = Math.ceil((d.getDay() + 1 + numberOfDays) / 7);

        weeks.add(`Week ${week}, ${d.getFullYear()}`);
        months.add(d.toLocaleString("en-GB", { month: "short", year: "numeric" }));
        years.add(d.getFullYear());
      });

      setAvailableWeeks([...weeks]);
      setAvailableMonths([...months]);
      setAvailableYears([...years]);
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  useEffect(() => {
    let data = [...complaints];

    if (categoryFilter !== "All") {
      data = data.filter(c => c.category?.toLowerCase() === categoryFilter.toLowerCase());
    }

    if (statusFilter !== "All") {
      data = data.filter(c => c.complaint_status?.toLowerCase() === statusFilter.toLowerCase());
    }

    if (dateFilterType !== "All" && dateFilterValue !== "All") {
      data = data.filter(c => {
        if (!c.uploaded_at) return false;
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
    if (!dateString) return "-";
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
    if (status?.toLowerCase() === "in progress") color = "bg-yellow-500";
    if (status?.toLowerCase() === "resolved") color = "bg-green-500";
    return (
      <span className={`${color} text-white px-4 py-1 rounded-full text-sm font-semibold whitespace-nowrap`}>
        {status || "-"}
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
        {priority || "-"}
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
            <NavLink
              to="/all-pages/DashboardDetails"
              className={({ isActive }) =>
                isActive ? "bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold" : "text-gray-600 hover:text-black px-4 py-2"
              }
            >
              Dashboard
            </NavLink>
            <NavLink to="/all-pages/AllComplaints" className="text-gray-600 hover:text-black px-4 py-2">All Complaints</NavLink>
            <NavLink to="/all-pages/ManageComplaints" className="bg-orange-400 text-white px-4 py-2 rounded-lg font-semibold">Manage Complaints</NavLink>
            <NavLink to="/all-pages/Analytics" className="text-gray-600 hover:text-black px-4 py-2">Analytics</NavLink>
            <NavLink to="/all-pages/Feedbacks" className="text-gray-600 hover:text-black px-4 py-2">Feedbacks</NavLink>
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <header className="bg-gradient-to-r from-teal-600 to-cyan-500 text-white px-6 py-4 rounded-lg mb-6">
            <h1 className="text-2xl font-bold">Manage Complaints</h1>
          </header>

          <div className="bg-white rounded-lg shadow-md overflow-x-auto p-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 text-left text-gray-600">
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Photo</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Chat</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Uploaded At</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.complaint_id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{c.complaint_id}</td>
                    <td className="px-4 py-3">
                      <a href={c.photo_url || "#"} target="_blank" rel="noopener noreferrer">
                        <img src={c.photo_url || "https://via.placeholder.com/80"} alt="Complaint" className="w-20 h-20 object-cover rounded cursor-pointer" />
                      </a>
                    </td>
                    <td className="px-4 py-3">{c.name || "-"}</td>
                    <td className="px-4 py-3">{c.category || "-"}</td>
                    <td className="px-4 py-3">{getPriorityBadge(c.Priority)}</td>
                    <td className="px-4 py-3">{getStatusBadge(c.complaint_status)}</td>
                    <td className="px-4 py-3">{c.chat ? c.chat.slice(0, 50) + (c.chat.length > 50 ? "..." : "") : "-"}</td>
                    <td className="px-4 py-3">
                      {c.address || "-"}
                      {c.latitude && c.longitude && (
                        <a href={`https://www.google.com/maps?q=${c.latitude},${c.longitude}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline ml-2">
                          View Location
                        </a>
                      )}
                    </td>
                    <td className="px-4 py-3">{formatDate(c.uploaded_at)}</td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/all-pages/ManageComplaintDetail/${c.complaint_id}`}
                        className="block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-3 rounded-lg shadow-md text-center transition-all duration-200"
                      >
                        Manage Complaint
                      </Link>
                    </td>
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
