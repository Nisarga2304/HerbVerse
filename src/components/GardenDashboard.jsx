// src/pages/GardenDashboard.jsx
import React from "react";
import { herbs } from "../data/herbs";
import PlantCard from "../components/PlantCard";

const GardenDashboard = () => {
  return (
    <div className="p-6 bg-green-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-800 mb-6 text-center">
        🌱 Herbal Garden Explorer
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {herbs.map((herb) => (
          <PlantCard key={herb.id} herb={herb} />
        ))}
      </div>
    </div>
  );
};

export default GardenDashboard;
