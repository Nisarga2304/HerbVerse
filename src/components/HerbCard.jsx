import React from "react";
import { Link } from "react-router-dom";

function HerbCard({ name, image, description }) {
  return (
    <Link to={`/herb/${name.toLowerCase()}`}>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 cursor-pointer">
        <img
          src={image}
          alt={name}
          className="rounded-xl w-full h-48 object-cover mb-4"
        />
        <h2 className="text-2xl font-semibold text-green-700 mb-2">{name}</h2>
        <p className="text-gray-600">{description}</p>
      </div>
    </Link>
  );
}

export default HerbCard;
