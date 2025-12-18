// src/components/IndiaMap.jsx
import React from "react";
import { MapContainer, TileLayer, Marker, Popup, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import indiaGeoJSON from "../data/india-states.json"; // make sure file exists

export default function IndiaMap() {
  const complaintLocations = [
    { lat: 28.6139, lng: 77.209, title: "Delhi Complaint" },
    { lat: 19.076, lng: 72.8777, title: "Mumbai Complaint" },
    { lat: 12.9716, lng: 77.5946, title: "Bangalore Complaint" },
  ];

  return (
    <MapContainer
      center={[22.9734, 78.6569]}
      zoom={5}
      style={{ height: "300px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <GeoJSON
        data={indiaGeoJSON}
        style={{ color: "#4F46E5", weight: 1, fillOpacity: 0.1 }}
      />
      {complaintLocations.map((loc, idx) => (
        <Marker key={idx} position={[loc.lat, loc.lng]}>
          <Popup>{loc.title}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
