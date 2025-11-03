import React from "react";
import { useParams, Link } from "react-router-dom";

function HerbDetails() {
  const { name } = useParams();

  const herbInfo = {
    tulsi: {
      title: "Tulsi (Holy Basil)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/5/57/Ocimum_tenuiflorum2.jpg",
      description:
        "Tulsi is known as the 'Queen of Herbs' for its healing properties. It helps in reducing stress, boosting immunity, and fighting respiratory issues.",
      uses: [
        "Used in herbal tea for sore throat",
        "Boosts immunity and fights infections",
        "Improves digestion and reduces stress",
      ],
    },
    neem: {
      title: "Neem (Azadirachta indica)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/3/3a/Neem_leaves.jpg",
      description:
        "Neem is known for its antibacterial, antifungal, and antiviral properties. It’s widely used in skincare and dental care.",
      uses: [
        "Treats acne and skin infections",
        "Acts as a natural pesticide",
        "Supports oral hygiene",
      ],
    },
    aloe: {
      title: "Aloe Vera",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/c/c7/Aloe_vera_flower_02.JPG",
      description:
        "Aloe Vera is rich in vitamins and antioxidants, helping to heal wounds, improve skin texture, and soothe burns.",
      uses: [
        "Soothes skin burns and cuts",
        "Improves digestion",
        "Used in hair and skincare products",
      ],
    },
    ashwagandha: {
      title: "Ashwagandha (Withania somnifera)",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/8/8f/Withania_somnifera_plant.jpg",
      description:
        "Ashwagandha is an adaptogenic herb that helps manage stress, enhance energy, and improve focus and sleep.",
      uses: [
        "Reduces stress and anxiety",
        "Boosts energy and stamina",
        "Improves sleep quality",
      ],
    },
  };

  const herb = herbInfo[name];

  if (!herb) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold text-red-600">
          Herb details not found 🌿
        </h1>
        <Link to="/" className="text-green-700 underline mt-4 block">
          Go back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="p-10">
      <Link
        to="/"
        className="text-green-700 underline hover:text-green-900 mb-6 block"
      >
        ← Back to Home
      </Link>
      <div className="bg-white rounded-3xl shadow-lg p-10 max-w-3xl mx-auto">
        <img
          src={herb.image}
          alt={herb.title}
          className="w-full h-64 object-cover rounded-2xl mb-6"
        />
        <h1 className="text-4xl font-bold text-green-800 mb-4">{herb.title}</h1>
        <p className="text-gray-700 text-lg mb-6">{herb.description}</p>

        <h2 className="text-2xl font-semibold text-green-700 mb-3">
          Common Uses:
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          {herb.uses.map((use, index) => (
            <li key={index}>{use}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default HerbDetails;
