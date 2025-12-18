import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js"; // MongoDB connection
import authRoutes from "./routes/authRoutes.js"; // MongoDB auth routes
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";
import mysql from "mysql2/promise";

connectDB(); // Connect to MongoDB for auth

// =========================================================
// 🔹 MySQL Pool (for complaints)
// =========================================================
const pool = mysql.createPool({
  host: "10.146.34.2",
  user: "public_user",
  password: "Kartikey@123",
  database: "civic",
  port: 3306,
});

const app = express();

// =========================================================
// 🔹 Middleware
// =========================================================
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(logger);

// =========================================================
// 🔹 Auth routes (MongoDB)
// =========================================================
app.use("/api/auth", authRoutes);

// =========================================================
// 🔹 Complaint routes (MySQL)
// =========================================================

// Get all complaints
app.get("/api/complaints", async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT complaint_id, name, category, complaint_status, address,
             uploaded_at, latitude, longitude, Priority, chat
      FROM users
    `);

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const dataWithPhoto = rows.map((c) => ({
      complaint_id: c.complaint_id || "-",
      name: c.name || "-",
      category: c.category || "-",
      complaint_status: c.complaint_status || "Pending",
      address: c.address || "-",
      uploaded_at: c.uploaded_at || null,
      latitude: c.latitude || null,
      longitude: c.longitude || null,
      Priority: c.Priority || "Medium",
      chat: c.chat || "No description",
      photo_url: `${baseUrl}/api/complaints/${c.complaint_id}/photo`,
    }));

    res.json(dataWithPhoto);
  } catch (err) {
    console.error("❌ Error fetching complaints:", err);
    res.status(500).json({ error: "Database fetch failed" });
  }
});

// Get single complaint
app.get("/api/complaints/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [complaints] = await pool.query(`
      SELECT complaint_id, name, category, complaint_status, address,
             uploaded_at, latitude, longitude, Priority, chat
      FROM users WHERE complaint_id = ?
    `, [id]);

    if (!complaints.length) return res.status(404).json({ error: "Complaint not found" });
    const complaint = complaints[0];

    const [historyRows] = await pool.query(
      "SELECT action, date FROM complaint_history WHERE complaint_id = ? ORDER BY date ASC",
      [id]
    );

    const [escalationRows] = await pool.query(
      "SELECT escalation_id, reason, escalated_by, escalated_at FROM escalations WHERE complaint_id = ? ORDER BY escalated_at ASC",
      [id]
    );

    complaint.history = historyRows || [];
    complaint.escalations = escalationRows || [];
    complaint.photo_url = `${req.protocol}://${req.get("host")}/api/complaints/${id}/photo`;

    // Ensure all fields exist
    complaint.name = complaint.name || "-";
    complaint.category = complaint.category || "-";
    complaint.complaint_status = complaint.complaint_status || "Pending";
    complaint.address = complaint.address || "-";
    complaint.uploaded_at = complaint.uploaded_at || null;
    complaint.latitude = complaint.latitude || null;
    complaint.longitude = complaint.longitude || null;
    complaint.Priority = complaint.Priority || "Medium";
    complaint.chat = complaint.chat || "No description";

    res.json(complaint);
  } catch (err) {
    console.error("❌ Error fetching complaint:", err);
    res.status(500).json({ error: "Database fetch failed" });
  }
});

// Get complaint photo
app.get("/api/complaints/:id/photo", async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query("SELECT photo FROM users WHERE complaint_id = ?", [id]);
    if (!rows.length || !rows[0].photo) return res.status(404).send("No photo found");
    res.setHeader("Content-Type", "image/png");
    res.send(rows[0].photo);
  } catch (err) {
    console.error("❌ Error fetching photo:", err);
    res.status(500).send("Error fetching photo");
  }
});

// Update complaint (status + optional note)
app.put("/api/complaints/:id", async (req, res) => {
  const { id } = req.params;
  const { complaint_status, note } = req.body;

  try {
    await pool.query("UPDATE users SET complaint_status = ? WHERE complaint_id = ?", [complaint_status, id]);
    await pool.query(
      "INSERT INTO complaint_history (complaint_id, action, date) VALUES (?, ?, NOW())",
      [id, `Status changed to ${complaint_status}`]
    );

    if (note && note.trim() !== "") {
      await pool.query(
        "INSERT INTO complaint_history (complaint_id, action, date) VALUES (?, ?, NOW())",
        [id, `Note added: ${note}`]
      );
    }

    res.json({ message: "✅ Complaint updated and history logged" });
  } catch (err) {
    console.error("❌ Error updating complaint:", err);
    res.status(500).json({ error: "Database update failed" });
  }
});

// Escalate complaint
app.put("/api/complaints/:id/escalate", async (req, res) => {
  const { id } = req.params;
  const { complaint_status, reason, escalated_by } = req.body;

  try {
    await pool.query("UPDATE users SET complaint_status = ? WHERE complaint_id = ?", [complaint_status, id]);
    await pool.query(
      "INSERT INTO escalations (complaint_id, reason, escalated_by) VALUES (?, ?, ?)",
      [id, reason || "No reason", escalated_by || "System"]
    );
    await pool.query(
      "INSERT INTO complaint_history (complaint_id, action, date) VALUES (?, ?, NOW())",
      [id, `Escalated with status: ${complaint_status}`]
    );

    res.json({ message: "✅ Complaint escalated", saved_status: complaint_status });
  } catch (err) {
    console.error("❌ Error escalating complaint:", err);
    res.status(500).json({ error: "Database escalate failed" });
  }
});

// Root
app.get("/", (req, res) => res.send("✅ API Running"));

// Error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
