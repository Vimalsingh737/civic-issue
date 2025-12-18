// src/pages/all-pages/Dashboard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const notices = [
    {
      id: 1,
      title: "Road Repair Alert",
      description: "Pothole repairs scheduled on Rainwood Rd from 15 Sep to 20 Sep.",
    },
    {
      id: 2,
      title: "Water Supply Maintenance",
      description: "Water supply will be interrupted in South Bay on 18 Sep from 9 AM to 5 PM.",
    },
    {
      id: 3,
      title: "Sanitation Drive",
      description: "Community cleaning drive organized on 22 Sep, all citizens invited.",
    },
    {
      id: 4,
      title: "Electricity Maintenance",
      description: "Power shutdown in Sylvan Ave on 19 Sep from 10 AM to 2 PM.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f8f8]">
      {/* Main Content */}
      <main className="flex-1 pt-20">
        {/* Banner */}
        <section className="bg-[#242426] flex items-center justify-center text-center py-20">
          <div>
            <h2 className="text-lg text-gray-400 mb-2 tracking-widest">
              MAKE JHARKHAND CLEAN TOGETHER
            </h2>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Ensuring Clean Roads <br /> Say No to Potholes
            </h1>
          </div>
        </section>

        {/* Moving Text (Marquee Effect) */}
        <section className="bg-[#2A2A2A] py-3 overflow-hidden relative">
          <div className="whitespace-nowrap animate-marquee hover:[animation-play-state:paused] text-gray-300 font-semibold text-lg">
            🚮 Clean Jharkhand • 🌱 Green Future • 🛣️ Say No to Potholes • ♻️ Keep the City Clean • 🚰 Save Water, Save Life •
          </div>
        </section>

       <section className="container mx-auto px-6 py-12">
  {/* Top Center Box */}
  <div className="flex justify-center mb-8">
    <div className="bg-white text-gray-800 rounded-lg p-6 shadow-md w-full sm:w-1/2 lg:w-1/3 text-center border border-gray-200 transition-transform hover:scale-105">
      <h2 className="text-4xl font-bold text-[#86e42b]">148</h2>
      <p className="text-lg font-medium text-gray-600">DASHBOARD</p>
      <Link to="/all-pages/DashboardDetails">
        <button className="mt-3 px-4 py-2 rounded-lg bg-[#86e42b] text-black font-semibold hover:bg-[#C6F415] transition">
          More info
        </button>
      </Link>
    </div>
  </div>

  {/* Grid of Boxes */}
  <div className="max-w-5xl mx-auto px-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
      <div className="bg-white text-gray-800 rounded-lg p-6 shadow-md text-center border border-gray-200 transition-transform hover:scale-105">
        <h2 className="text-4xl font-bold text-[#86e42b]">49174</h2>
        <p className="text-lg text-gray-600">ALL COMPLAINTS</p>
        <Link to="/all-pages/AllComplaints">
          <button className="mt-3 px-4 py-2 rounded-lg bg-[#86e42b] text-black font-semibold hover:bg-[#C6F415] transition">
            More info
          </button>
        </Link>
      </div>

      <div className="bg-white text-gray-800 rounded-lg p-6 shadow-md text-center border border-gray-200 transition-transform hover:scale-105">
        <h2 className="text-4xl font-bold text-[#86e42b]">23223</h2>
        <p className="text-lg text-gray-600">MANAGE COMPLAINTS</p>
        <Link to="/all-pages/ManageComplaints">
          <button className="mt-3 px-4 py-2 rounded-lg bg-[#86e42b] text-black font-semibold hover:bg-[#C6F415] transition">
            More info
          </button>
        </Link>
      </div>

      <div className="bg-white text-gray-800 rounded-lg p-6 shadow-md text-center border border-gray-200 transition-transform hover:scale-105">
        <h2 className="text-4xl font-bold text-[#86e42b]">512</h2>
        <p className="text-lg text-gray-600">ANALYTICS</p>
        <Link to="/all-pages/Analytics">
          <button className="mt-3 px-4 py-2 rounded-lg bg-[#86e42b] text-black font-semibold hover:bg-[#C6F415] transition">
            More info
          </button>
        </Link>
      </div>

      <div className="bg-white text-gray-800 rounded-lg p-6 shadow-md text-center border border-gray-200 transition-transform hover:scale-105">
        <h2 className="text-4xl font-bold text-[#86e42b]">305</h2>
        <p className="text-lg text-gray-600">FEEDBACKS</p>
        <Link to="/all-pages/Feedbacks">
          <button className="mt-3 px-4 py-2 rounded-lg bg-[#86e42b] text-black font-semibold hover:bg-[#C6F415] transition">
            More info
          </button>
        </Link>
      </div>
    </div>
  </div>
</section>


        {/* Notice Section (Infinite Scroll Marquee inside Frame) */}
        <section className="bg-[#f8f8f8] py-6 relative overflow-hidden">
          <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">Notices</h2>
          <div className="overflow-hidden border border-gray-200 rounded-lg mx-6 bg-white">
            <div className="flex animate-marquee-infinite gap-6 py-4">
              {[...notices, ...notices].map((notice, index) => (
                <div
                  key={index}
                  className="inline-block bg-[#f0f0f0] rounded-lg shadow-md p-4 min-w-[250px] max-w-[250px] flex-shrink-0 break-words overflow-hidden"
                >
                  <h3 className="font-semibold mb-1 text-sm sm:text-base break-words text-gray-900">
                    {notice.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm break-words overflow-hidden text-ellipsis [overflow-wrap:anywhere]">
                    {notice.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <style>
            {`
              @keyframes marquee-infinite {
                0% { transform: translateX(0%); }
                100% { transform: translateX(-50%); }
              }
              .animate-marquee-infinite {
                display: flex;
                animation: marquee-infinite 20s linear infinite;
              }
              .animate-marquee-infinite:hover {
                animation-play-state: paused;
              }
            `}
          </style>
        </section>

       {/* Video Section */}
<section className="bg-[#f8f8f8] py-12">
  <div className="container mx-auto px-6 text-center">
    <h2 className="text-2xl font-semibold mb-6 text-gray-800">Watch Our Initiative</h2>
    <div className="flex justify-center">
      <iframe
        width="720"
        height="400"
        src="https://www.youtube.com/embed/ANWHrsUMqYE?start=126" // ✅ embed URL with start time
        title="PHED Bihar Video"
        className="rounded-lg shadow-md border-4 border-[#86e42b]"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  </div>
</section>

      </main>

      {/* Footer */}
      <footer className="bg-[#242426] text-white py-6 mt-auto">
        <div className="container mx-auto px-6 text-center">
          <p>© 2025 PHED Jharkhand. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}


