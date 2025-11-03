import React, { useState } from 'react';
import { getPlantData } from '../services/plantApi';
import { Search, Loader2 } from 'lucide-react';

const PlantSearch = () => {
  const [query, setQuery] = useState('');
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const result = await getPlantData(query);
      setPlants(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plants (e.g., tulsi, aloe vera)"
            className="flex-1 px-4 py-2 rounded-lg border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Search className="w-5 h-5" />
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="text-red-600 mb-4">
          Error: {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plants.map((plant) => (
          <div
            key={plant.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            {plant.default_image?.original_url && (
              <img
                src={plant.default_image.original_url}
                alt={plant.common_name}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-4">
              <h2 className="text-xl font-semibold text-green-800 mb-2">
                {plant.common_name}
              </h2>
              {plant.scientific_name && (
                <p className="text-sm text-green-600 italic mb-2">
                  {plant.scientific_name}
                </p>
              )}
              {plant.description && (
                <p className="text-gray-600 text-sm">
                  {plant.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {plants.length === 0 && !loading && !error && (
        <div className="text-center text-gray-600">
          Search for plants to see results
        </div>
      )}
    </div>
  );
};

export default PlantSearch;