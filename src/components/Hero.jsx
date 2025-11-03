import React from "react";

function Home() {
  return (
    <div className="text-center p-10">
      <section className="bg-green-50 py-20 rounded-3xl shadow-inner">
        <h1 className="text-5xl font-extrabold text-green-800 mb-6">
          Discover Nature’s Healing Power 🌿
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Explore a world of medicinal herbs, their uses, and how they can help
          improve your health naturally with Herbverse.
        </p>
        <button className="mt-8 bg-green-700 text-white px-6 py-3 rounded-full hover:bg-green-800 transition">
          Explore Herbs
        </button>
      </section>
    </div>
  );
}

export default Home;
