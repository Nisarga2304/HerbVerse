// ⚠️ Replace this with your actual API key in quotes
const API_KEY = process.env.REACT_APP_PERENUAL_API_KEY;
const BASE_URL = "https://perenual.com/api";

// Verify API key is loaded
console.log("API Key available:", !!API_KEY);

// 🌿 Get plant data by name
export const getPlantData = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/species-list?key=${API_KEY}&q=${encodeURIComponent(query)}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch plant data");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching plant data:", error);
    throw error;
  }
};

// 🧪 Test API connectivity
export const testAPIEndpoint = async () => {
  try {
    const response = await fetch(`${BASE_URL}/species-list?page=1&key=${API_KEY}`);
    const data = await response.json();
    console.log("API Test Response:", data);
    return data;
  } catch (error) {
    console.error("API Test Error:", error);
    throw error;
  }
};

// 🌱 Get full plants list
export const getPlantsList = async (page = 1) => {
  try {
    const response = await fetch(`${BASE_URL}/species-list?page=${page}&key=${API_KEY}`);
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch plants");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching plants:", error);
    throw new Error("Failed to load plants. Please try again later.");
  }
};

// 🌸 Get plant details by ID
export const getPlantById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/species/details/${id}?key=${API_KEY}`);
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch plant details");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching plant details:", error);
    throw new Error("Failed to load plant details. Please try again later.");
  }
};

// 🌼 Identify plant from image
export const identifyPlant = async (imageFile) => {
  try {
    const formData = new FormData();
    formData.append("file", imageFile);

    const response = await fetch(`${BASE_URL}/identify?key=${API_KEY}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: formData,
    });

    const responseText = await response.text();
    if (!response.ok) {
      console.error("Server error:", responseText);
      throw new Error("Server error or invalid image.");
    }

    let data;
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error("Invalid JSON response from server.");
    }

    if (!data.results || data.results.length === 0) {
      throw new Error("No plant matches found. Try a clearer image.");
    }

    const bestMatch = data.results[0];

    return {
      plant_name: bestMatch.name || "Unknown Plant",
      scientific_name: bestMatch.scientific_name || "Not available",
      probability: bestMatch.score || 0,
      matched_image: bestMatch.default_image?.regular_url || null,
      details: bestMatch.details || "No details available.",
    };
  } catch (error) {
    console.error("Plant identification error:", error);
    throw new Error(error.message || "Failed to identify plant. Please try again.");
  }
};
