import React, { useState, useRef } from "react";
import { Camera, Upload, Leaf, Check, X, Search, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import usePlantStore from "../store/plantStore";

function PlantIdentifier({ onPlantIdentified }) {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);
  const { loading, identificationResults, identifyPlantFromImage, error, clearError } = usePlantStore();

  const handleIdentification = async (file) => {
    try {
      clearError();
      console.log('Starting plant identification...');
      await identifyPlantFromImage(file);
      console.log('Identification results:', identificationResults);
      if (identificationResults && onPlantIdentified) {
        onPlantIdentified(identificationResults);
      }
    } catch (error) {
      console.error('Identification error:', error);
      // The error will be handled by the store and displayed in the UI
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      alert('Please select a JPG, JPEG, or PNG image file');
      return;
    }

    // Check file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('Please select an image smaller than 2MB');
      return;
    }

    try {
      // Create a temporary URL for the image
      const imageUrl = URL.createObjectURL(file);
      
      // Load the image to check dimensions
      const img = new Image();
      img.src = imageUrl;
      
      await new Promise((resolve, reject) => {
        img.onload = () => {
          // Log image details for debugging
          console.log('Image details:', {
            type: file.type,
            size: `${(file.size / 1024).toFixed(2)}KB`,
            dimensions: `${img.width}x${img.height}`
          });

          // Check minimum dimensions
          if (img.width < 224 || img.height < 224) {
            reject(new Error('Image must be at least 224x224 pixels'));
            return;
          }

          resolve();
        };
        img.onerror = () => reject(new Error('Failed to load image'));
      });

      setImage(imageUrl);
      await handleIdentification(file);
    } catch (error) {
      alert(error.message);
      setImage(null);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div
        className="relative border-2 border-dashed border-green-300 rounded-xl p-8 text-center hover:border-green-500 transition-all cursor-pointer bg-white"
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const file = e.dataTransfer.files[0];
          if (file && file.type.startsWith('image/')) {
            setImage(URL.createObjectURL(file));
            identifyPlant(file);
          }
        }}
      >
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />

        {!image ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="flex justify-center">
              <Camera className="w-12 h-12 text-green-500" />
            </div>
            <div>
              <p className="text-lg font-medium text-green-800">
                Drag and drop an image here, or click to select
              </p>
              <p className="text-sm text-green-600 mt-2">
                Name your image file after the plant for better identification
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-60 h-60 mx-auto"
            >
              <img
                src={image}
                alt="Uploaded plant"
                className="w-full h-full object-cover rounded-xl shadow-md"
              />
            </motion.div>

            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center gap-2"
                >
                  <Search className="w-5 h-5 text-green-600 animate-pulse" />
                  <span className="text-green-600">Identifying plant...</span>
                </motion.div>
              )}

              {!loading && identificationResults && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-center gap-2 text-green-600">
                    <Check className="w-5 h-5" />
                    <span className="font-medium">Identified as {identificationResults.plant_name}</span>
                  </div>
                  
                  <div className="bg-green-50 rounded-xl p-6 text-left">
                    <h3 className="text-xl font-semibold text-green-800 mb-3 flex items-center gap-2">
                      <Leaf className="w-5 h-5 text-green-600" />
                      Health Benefits & Uses
                    </h3>
                    <p className="text-green-700 mb-4">{identificationResults.plant_details}</p>
                    
                    <div className="mt-4">
                      <h4 className="font-medium text-green-800 mb-2">Plant Information:</h4>
                      <div className="flex flex-wrap gap-2">
                        {identificationResults.probability >= 0.8 && (
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                            High Confidence ({Math.round(identificationResults.probability * 100)}%)
                          </span>
                        )}
                        {identificationResults.edible && (
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                            Edible
                          </span>
                        )}
                        {identificationResults.medicinal_use && (
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                            Medicinal
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {!loading && !identificationResults && error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-center gap-2 text-red-600">
                    <X className="w-5 h-5" />
                    <span>{error}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Please ensure:</p>
                    <ul className="list-disc list-inside mt-2">
                      <li>Image is clear and well-lit</li>
                      <li>File size is under 2MB</li>
                      <li>Image format is JPG, JPEG, or PNG</li>
                      <li>Plant is the main focus of the image</li>
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {!image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 p-4 bg-green-50 rounded-lg text-sm text-green-700"
        >
          <p className="flex items-center gap-2">
            <Info className="w-4 h-4" />
            Upload a clear image of a plant to identify it using our AI-powered plant recognition system
          </p>
        </motion.div>
      )}
    </div>
  );
}

export default PlantIdentifier;
