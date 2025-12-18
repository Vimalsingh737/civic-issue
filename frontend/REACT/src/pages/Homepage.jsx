import React from "react";
import { useNavigate } from "react-router-dom";
import { Building2, Trees } from "lucide-react"; // icons

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 via-white to-green-100">
      <div className="text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Choose Your Portal
        </h1>

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Municipal */}
          <div
            onClick={() => navigate("/login?type=municipal")}
            className="cursor-pointer group p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-200"
          >
            <Building2 className="w-16 h-16 mx-auto text-blue-600 group-hover:scale-110 transition-transform" />
            <h2 className="mt-4 text-2xl font-semibold text-gray-700">
              Municipal
            </h2>
            <p className="mt-2 text-gray-500 text-sm">
              Access services and complaints for municipal areas.
            </p>
          </div>

          {/* Panchayat */}
          <div
            onClick={() => navigate("/login?type=panchayat")}
            className="cursor-pointer group p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-200"
          >
            <Trees className="w-16 h-16 mx-auto text-green-600 group-hover:scale-110 transition-transform" />
            <h2 className="mt-4 text-2xl font-semibold text-gray-700">
              Panchayat
            </h2>
            <p className="mt-2 text-gray-500 text-sm">
              Access services and complaints for rural areas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
