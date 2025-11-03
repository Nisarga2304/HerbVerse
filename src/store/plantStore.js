import { create } from 'zustand';
import { getPlantsList, getPlantById, identifyPlant } from '../services/plantApi';

const usePlantStore = create((set) => ({
  plants: [],
  selectedPlant: null,
  loading: false,
  error: null,
  
  // Fetch plants list
  fetchPlants: async (page = 1) => {
    set({ loading: true });
    try {
      const data = await getPlantsList(page);
      set({ plants: data.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  // Fetch single plant details
  fetchPlantDetails: async (id) => {
    set({ loading: true });
    try {
      const data = await getPlantById(id);
      set({ selectedPlant: data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  // Identify plant from image
  identifyPlantFromImage: async (imageFile) => {
    set({ loading: true });
    try {
      const data = await identifyPlant(imageFile);
      set({ identificationResults: data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  // Clear selected plant
  clearSelectedPlant: () => {
    set({ selectedPlant: null });
  },

  // Clear error
  clearError: () => {
    set({ error: null });
  },
}));

export default usePlantStore;