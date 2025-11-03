// src/components/PlantDisplay.jsx
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Leaf, HeartPulse, Loader2 } from "lucide-react";
import usePlantStore from "../store/plantStore";

const PlantDisplay = ({ disease }) => {
  const { plants, loading, error, fetchPlants } = usePlantStore();

  useEffect(() => {
    // Test API connection when component mounts
    const testAPI = async () => {
      try {
        console.log("Testing API connection...");
        await fetchPlants();
        console.log("API Response:", plants);
      } catch (err) {
        console.error("API Error:", err);
      }
    };
    testAPI();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="animate-spin h-8 w-8 text-green-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 mt-6">
        ❌ Error: {error}
      </div>
    );
  }

  if (!plants || plants.length === 0) {
    return (
      <div className="text-center text-gray-600 mt-6">
        🌱 No plants found for <span className="font-semibold">{disease}</span>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center text-green-700 mb-8 flex items-center justify-center gap-2">
        <HeartPulse className="text-green-600" /> {disease} – Natural Cures
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {plants.map((plant, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="backdrop rounded-2xl shadow-lg overflow-hidden transition-all hover:shadow-green-200"
          >
            <img
              src={plant.default_image?.medium_url || "/images/default_plant.jpg"}
              alt={plant}
              className="h-56 w-full object-cover"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold text-green-800 mb-2 flex items-center justify-center gap-2">
                <Leaf className="text-green-600" /> {plant.common_name}
              </h3>
              <p className="text-gray-600">
                🌿 {plant.common_name} helps naturally manage{" "}
                <span className="font-semibold text-green-700">{disease}</span>.
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PlantDisplay;
