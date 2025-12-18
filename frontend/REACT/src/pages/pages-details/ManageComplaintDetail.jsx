import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function ManageComplaintDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Local state for form fields
  const [assignedOfficer, setAssignedOfficer] = useState("");
  const [status, setStatus] = useState("Pending");
  const [note, setNote] = useState("");

  useEffect(() => {
    fetchComplaint();
    // eslint-disable-next-line
  }, [id]);

  // Fetch complaint details from backend
  const fetchComplaint = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/complaints/${id}`);
      setComplaint(res.data);

      // Populate form fields
      setAssignedOfficer(res.data.assigned_officer || "");
      setStatus(res.data.complaint_status || "Pending");
    } catch (err) {
      console.error("❌ Error fetching complaint:", err);
      setComplaint(null);
    } finally {
      setLoading(false);
    }
  };

  // Escalate complaint
  const handleEscalate = async () => {
    if (!window.confirm("Are you sure you want to escalate this complaint?")) return;
    try {
      setSaving(true);
      await axios.put(`http://localhost:5000/api/complaints/${id}/escalate`, {
        complaint_status: status,
        reason: "Manual escalation",
        escalated_by: "Admin",
      });

      setComplaint((prev) => ({
        ...prev,
        complaint_status: status,
        history: [
          ...(prev.history || []),
          { date: new Date().toISOString(), action: `Escalated with status: ${status}` },
        ],
      }));

      alert(`✅ Complaint escalated with status: ${status}`);
    } catch (err) {
      console.error("❌ Error escalating complaint:", err);
      alert("Failed to escalate complaint.");
    } finally {
      setSaving(false);
    }
  };

  // Save complaint updates
  const handleSave = async () => {
    try {
      setSaving(true);
      await axios.put(`http://localhost:5000/api/complaints/${id}`, {
        assigned_officer: assignedOfficer,
        complaint_status: status,
        note: note,
      });

      setComplaint((prev) => ({
        ...prev,
        assigned_officer: assignedOfficer,
        complaint_status: status,
        history: [
          ...(prev.history || []),
          { date: new Date().toISOString(), action: `Updated - ${status}` },
          ...(note ? [{ date: new Date().toISOString(), action: `Note added: ${note}` }] : []),
        ],
      }));

      setNote("");
      alert("✅ Complaint updated successfully!");
    } catch (err) {
      console.error("❌ Error updating complaint:", err);
      alert("Failed to update complaint.");
    } finally {
      setSaving(false);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Status badge
  const getStatusBadge = (status) => {
    let color = "bg-gray-400";
    if (status?.toLowerCase() === "pending") color = "bg-yellow-400";
    if (status?.toLowerCase() === "in progress") color = "bg-blue-500";
    if (status?.toLowerCase() === "resolved") color = "bg-green-500";
    return (
      <span className={`${color} text-white px-3 py-1 rounded-md text-xs font-semibold`}>
        {status || "-"}
      </span>
    );
  };

  if (loading) return <div className="min-h-screen p-6">Loading...</div>;
  if (!complaint) return <div className="min-h-screen p-6">Complaint not found</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-1 p-6 pt-20 max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold">{complaint.title || "Complaint Detail"}</h1>
              <p className="text-gray-500">
                Submitted on {formatDate(complaint.uploaded_at)}
              </p>
            </div>
            {getStatusBadge(complaint.complaint_status)}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left side - Complaint Info */}
          <div className="bg-white rounded-lg shadow p-6 space-y-4">
            <h2 className="text-lg font-semibold">Complainant Information</h2>
            <p><strong>Name:</strong> {complaint.name || "-"}</p>
            <p><strong>Phone:</strong> {complaint.phone || "-"}</p>
            <p><strong>Email:</strong> {complaint.email || "-"}</p>
            <p><strong>Address:</strong> {complaint.address || "-"}</p>

            <h2 className="text-lg font-semibold pt-4">Complaint Details</h2>
            <p>{complaint.chat || "-"}</p>
            <div className="flex space-x-2 mt-2">
              {complaint.photo_url && (
                <img
                  src={complaint.photo_url}
                  alt="Complaint"
                  className="w-28 h-28 object-cover rounded"
                />
              )}
              {complaint.latitude && complaint.longitude && (
                <iframe
                  title="map"
                  className="w-28 h-28 rounded"
                  src={`https://maps.google.com/maps?q=${complaint.latitude},${complaint.longitude}&z=15&output=embed`}
                ></iframe>
              )}
            </div>

            <h2 className="text-lg font-semibold pt-4">History</h2>
            {complaint.history?.length ? (
              <ul className="text-sm text-gray-700 space-y-1">
                {complaint.history.map((h, idx) => (
                  <li key={idx}>
                    <span className="font-semibold">{formatDate(h.date)}:</span>{" "}
                    {h.action || "-"}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No history available</p>
            )}
          </div>

          {/* Right side - Admin Actions */}
          <div className="bg-white rounded-lg shadow p-6 space-y-4">
            <h2 className="text-lg font-semibold">Admin Actions</h2>

            {/* Assign Officer */}
            <div>
              <label className="block text-sm font-medium mb-1">Assign Officer</label>
              <select
                value={assignedOfficer}
                onChange={(e) => setAssignedOfficer(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">Select officer...</option>
                <option value="Officer Smith">Officer Smith</option>
                <option value="Officer Johnson">Officer Johnson</option>
              </select>
            </div>

            {/* Update Status */}
            <div>
              <label className="block text-sm font-medium mb-1">Update Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            {/* Add Note */}
            <div>
              <label className="block text-sm font-medium mb-1">Add Note / Comment</label>
              <textarea
                rows="3"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full border rounded px-3 py-2"
                placeholder="Type here..."
              ></textarea>
            </div>

            {/* Escalate Button */}
            <button
              onClick={handleEscalate}
              disabled={saving}
              className={`w-full py-2 rounded text-white ${
                saving ? "bg-gray-400 cursor-not-allowed" : "bg-red-500 hover:bg-red-600"
              }`}
            >
              {saving ? "Processing..." : "Escalate"}
            </button>

            {/* Save & Close Buttons */}
            <div className="flex justify-end space-x-2 pt-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className={`px-4 py-2 rounded text-white ${
                  saving ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => navigate(-1)}
                className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
