export const loadPlantImages = () => {
  const images = import.meta.glob("../assets/plants/*.{jpg,jpeg,png,webp}", { eager: true });
  const imageMap = {};

  for (const path in images) {
    const fileName = path.split("/").pop().split(".")[0];
    imageMap[fileName.toLowerCase()] = images[path].default;
  }

  return imageMap;
};

