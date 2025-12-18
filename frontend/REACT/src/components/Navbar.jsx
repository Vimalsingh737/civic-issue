import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { Power } from "lucide-react";

export default function Navbar() {
  const { token, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center fixed top-0 left-0 w-full z-50">
      <Link to="/" className="flex items-center space-x-3">
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Jharkhand_Rajakiya_Chihna.svg/285px-Jharkhand_Rajakiya_Chihna.svg.png"
    alt="Logo"
    className="h-12"
  />
  <div className="flex flex-col justify-center text-center">
    <span className="font-bold text-gray-800 text-lg leading-tight">
      Government of Jharkhand
    </span>
    <span className="font-bold text-gray-600 text-sm leading-tight">
      झारखण्ड सरकार
    </span>
  </div>
</Link>


        
      {/* Nav Links */}
      <div className="flex items-center space-x-6">
        <Link to="/" className="hover:text-yellow-600">
          Home
        </Link>
        <Link to="/about" className="hover:text-yellow-600">
          About
        </Link>
        <Link to="/faq" className="hover:text-yellow-600">
          FAQ
        </Link>
        <Link to="/contact" className="hover:text-yellow-600">
          Contact Us
        </Link>

        {/* Auth */}
        {token ? (
          <>
            
            <button
              onClick={logout}
              className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition"
              title="Logout"
            >
              <Power className="w-5 h-5" />
            </button>
          </>
        ) : (
          <>
            <Link
              to="/register"
              className="hover:text-yellow-600 font-semibold"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 bg-yellow-500 text-white rounded-md shadow-md hover:bg-yellow-600 transition"
            >
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}


