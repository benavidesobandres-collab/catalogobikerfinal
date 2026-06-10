export const fetchData = async () => {
  try {
    const response = await fetch("./api/data.json");
    return await response.json();
  } catch (error) {
    console.error("Error cargando el JSON:", error);
    return [];
  }
};
