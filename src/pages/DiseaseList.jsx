import React, { useState, useRef } from "react";
import { Search, Leaf, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { diseasePlantMapping } from "../data/diseaseData";

function DiseaseList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [identifiedPlant, setIdentifiedPlant] = useState(null);
  const fileInputRef = useRef(null);

  // Filter diseases based on user search
  const filteredDiseases = diseasePlantMapping.filter((item) =>
    item.disease.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Create a map of all available plants
  const availablePlants = {};
  diseasePlantMapping.forEach(disease => {
    disease.plants.forEach(plant => {
      if (!availablePlants[plant.name.toLowerCase()]) {
        availablePlants[plant.name.toLowerCase()] = {
          ...plant,
          diseases: [disease.disease]
        };
      } else {
        availablePlants[plant.name.toLowerCase()].diseases.push(disease.disease);
      }
    });
  });

  // Handle search and selection
  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    if (term === "") {
      setSelectedDisease(null);
    } else if (filteredDiseases.length === 1) {
      setSelectedDisease(filteredDiseases[0]);
    }
  };

    // Handle plant identification
    const handleImageUpload = (e) => {
      const file = e.target.files[0];
      if (file && file.type.startsWith('image/')) {
        setUploadedImage(URL.createObjectURL(file));
        console.log("Image uploaded:", file.name); // Debug log
        identifyPlant(file);
      }
    };

    const identifyPlant = (file) => {
      const fileName = file.name.toLowerCase();
      console.log("Identifying plant from filename:", fileName); // Debug log
      console.log("Available plants:", Object.keys(availablePlants)); // Debug log
    
      // Try to match the filename with any available plant name
      let matchedPlant = null;
    
      // First, try exact plant name match
      Object.values(availablePlants).forEach(plant => {
        const plantName = plant.name.toLowerCase();
        if (fileName.includes(plantName)) {
          console.log("Found match:", plant.name); // Debug log
          matchedPlant = plant;
        }
      });

      // If no match found, try with common variations
      if (!matchedPlant) {
        Object.values(availablePlants).forEach(plant => {
          const plantName = plant.name.toLowerCase();
          const variations = [
            plantName,
            plantName.replace(' ', ''),
            plantName.replace(' ', '_'),
            plantName.replace(' ', '-'),
            plantName.split(' ')[0] // Try matching just the first word
          ];
        
          if (variations.some(variant => fileName.includes(variant))) {
            console.log("Found match with variation:", plant.name); // Debug log
            matchedPlant = plant;
          }
        });
      }

      if (matchedPlant) {
        console.log("Successfully identified plant:", matchedPlant.name); // Debug log
        setIdentifiedPlant(matchedPlant);
      
        // Find diseases that use this plant
        const relatedDiseases = diseasePlantMapping.filter(disease =>
          disease.plants.some(p => p.name.toLowerCase() === matchedPlant.name.toLowerCase())
        );
      
        if (relatedDiseases.length > 0) {
          console.log("Found related diseases:", relatedDiseases.map(d => d.disease)); // Debug log
          setSelectedDisease(relatedDiseases[0]);
        }
      } else {
        console.log("No plant match found"); // Debug log
        setIdentifiedPlant(null);
      }
    };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-green-50 via-white to-green-100">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-3 flex items-center justify-center gap-3">
          <Leaf className="text-green-600" />
          Herbal Remedies Finder
        </h1>
        <p className="text-green-600 text-lg">Discover nature's healing solutions</p>
      </motion.div>

      {/* Search Bar */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-xl mx-auto mb-12"
      >
        <div className="flex items-center bg-white shadow-lg rounded-full px-6 py-4 border border-green-100">
          <Search className="text-green-600 w-6 h-6 mr-3" />
          <input
            type="text"
            placeholder="Search ailments (e.g., Cold, Headache, Fever)..."
            className="w-full outline-none text-lg text-green-800 placeholder-green-400"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
      </motion.div>

      {/* Diseases List */}
      <AnimatePresence mode="wait">
        {!selectedDisease && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredDiseases.map((item, idx) => (
              <motion.div
                key={item.disease}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group"
                onClick={() => setSelectedDisease(item)}
              >
                <div className="p-6 border border-green-50">
                  <h2 className="text-xl md:text-2xl font-bold text-green-800 group-hover:text-green-600 transition-colors flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-green-500" />
                    {item.disease}
                  </h2>
                  <p className="text-green-600 mt-2 group-hover:text-green-500">
                    Click to explore natural remedies →
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Selected Disease Details */}
        {selectedDisease && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white rounded-xl shadow-xl p-8">
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-green-100">
                <h2 className="text-3xl font-bold text-green-800 flex items-center gap-3">
                  <Leaf className="text-green-600" />
                  {selectedDisease.disease}
                </h2>
                <button
                  onClick={() => setSelectedDisease(null)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-50 hover:bg-green-100 text-green-700 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to list
                </button>
              </div>

              <div className="flex flex-col space-y-8">
                <div className="grid grid-cols-3 gap-4 text-sm font-semibold text-green-800 px-4 py-2 bg-green-50 rounded-lg">
                  <div>Herb</div>
                  <div>Image</div>
                  <div>How to Use</div>
                </div>
                
                {selectedDisease.plants.map((plant, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="grid grid-cols-3 gap-4 items-center p-4 hover:bg-green-50/30 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Leaf className="w-5 h-5 text-green-500" />
                      <h3 className="font-bold text-lg text-green-800">{plant.name}</h3>
                    </div>
                    
                    <div className="flex justify-center">
                      <div className="w-24 h-24 overflow-hidden rounded-lg border-2 border-green-100 shadow-sm">
                        <motion.img
                          whileHover={{ scale: 1.1 }}
                          transition={{ type: "tween" }}
                          src={plant.image.toLowerCase().replace('/images/aloe vera.jpg', '/images/aloe_vera.jpg')}
                          alt={plant.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/images/default.jpg';
                          }}
                        />
                      </div>
                    </div>

                    <div className="text-green-700 leading-relaxed">
                      <p className="bg-white p-3 rounded-lg border border-green-100 shadow-sm">
                        {plant.uses}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-green-50/50 rounded-lg border border-green-100">
                <p className="text-green-700 text-sm">
                  <span className="font-semibold">Note:</span> Always consult with a healthcare professional before starting any herbal treatment. These are traditional remedies and their effectiveness may vary.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* No Results Message */}
      {filteredDiseases.length === 0 && !uploadedImage && (
        <div className="text-center mt-8 bg-white p-6 rounded-lg shadow">
          <p className="text-lg text-green-800">
            No diseases found. Try searching for something else.
          </p>
          <p className="text-sm text-green-600 mt-2">
            Try searching for: Cold, Headache, Fever, etc.
          </p>
        </div>
      )}

      {/* Plant Identifier removed from DiseaseList - moved to /identifier page */}
    </div>
  );
}

export default DiseaseList;
