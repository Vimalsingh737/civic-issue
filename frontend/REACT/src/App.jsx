import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Register from "./pages/Register";
import Login from "./pages/Login";
import OtpVerify from "./pages/OtpVerify";
import Dashboard from "./pages/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";

import DashboardDetails from "./pages/all-pages/DashboardDetails";
import AllComplaints from "./pages/all-pages/AllComplaints";
import ManageComplaints from "./pages/all-pages/ManageComplaints";
import ManageComplaintDetail from "./pages/pages-details/ManageComplaintDetail";
import Analytics from "./pages/all-pages/Analytics";
import Feedbacks from "./pages/all-pages/Feedbacks";

import LayoutWithNavbar from "./components/LayoutWithNavbar";
import LayoutWithoutNavbar from "./components/LayoutWithoutNavbar";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./styles/toastify.css";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>

          {/* Public Routes (No Navbar) */}
          <Route
            path="/register"
            element={
              <LayoutWithoutNavbar>
                <Register />
              </LayoutWithoutNavbar>
            }
          />

          <Route
            path="/login"
            element={
              <LayoutWithoutNavbar>
                <Login />
              </LayoutWithoutNavbar>
            }
          />

          <Route
            path="/otp-verify"
            element={
              <LayoutWithoutNavbar>
                <OtpVerify />
              </LayoutWithoutNavbar>
            }
          />

          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="/dashboard" />} />

          {/* Protected Routes (With Navbar) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <LayoutWithNavbar>
                  <Dashboard />
                </LayoutWithNavbar>
              </ProtectedRoute>
            }
          />

          <Route
            path="/all-pages/DashboardDetails"
            element={
              <ProtectedRoute>
                <LayoutWithNavbar>
                  <DashboardDetails />
                </LayoutWithNavbar>
              </ProtectedRoute>
            }
          />

          <Route
            path="/all-pages/AllComplaints"
            element={
              <ProtectedRoute>
                <LayoutWithNavbar>
                  <AllComplaints />
                </LayoutWithNavbar>
              </ProtectedRoute>
            }
          />

          <Route
            path="/all-pages/ManageComplaints"
            element={
              <ProtectedRoute>
                <LayoutWithNavbar>
                  <ManageComplaints />
                </LayoutWithNavbar>
              </ProtectedRoute>
            }
          />

          {/* Dynamic Route */}
          <Route
            path="/all-pages/ManageComplaintDetail/:id"
            element={
              <ProtectedRoute>
                <LayoutWithNavbar>
                  <ManageComplaintDetail />
                </LayoutWithNavbar>
              </ProtectedRoute>
            }
          />

          <Route
            path="/all-pages/Analytics"
            element={
              <ProtectedRoute>
                <LayoutWithNavbar>
                  <Analytics />
                </LayoutWithNavbar>
              </ProtectedRoute>
            }
          />

          <Route
            path="/all-pages/Feedbacks"
            element={
              <ProtectedRoute>
                <LayoutWithNavbar>
                  <Feedbacks />
                </LayoutWithNavbar>
              </ProtectedRoute>
            }
          />

        </Routes>
      </Router>

      <ToastContainer />
    </AuthProvider>
  );
}
