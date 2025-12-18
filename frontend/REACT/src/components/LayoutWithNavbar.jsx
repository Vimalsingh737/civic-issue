import React from "react";
import Navbar from "../components/Navbar";

export default function LayoutWithNavbar({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
