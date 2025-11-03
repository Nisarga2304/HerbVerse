// src/components/PlantCard.jsx
import React from "react";

const PlantCard = ({ herb }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
      <img
        src={herb.image}
        alt={herb.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-semibold text-green-800 mb-2">
          {herb.name}
        </h2>
        <p className="text-gray-700 text-sm mb-2">{herb.description}</p>

        <h3 className="text-green-700 font-medium mt-2">🌿 Benefits:</h3>
        <ul className="list-disc list-inside text-gray-600 text-sm">
          {herb.benefits.map((benefit, index) => (
            <li key={index}>{benefit}</li>
          ))}
        </ul>

        <h3 className="text-green-700 font-medium mt-2">💧 Uses:</h3>
        <p className="text-gray-600 text-sm">{herb.uses}</p>
      </div>
    </div>
  );
};

export default PlantCard;
