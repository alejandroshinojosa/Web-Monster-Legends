const API_URL = "http://localhost:3001";

export async function getMonsters() {
  const response = await fetch(`${API_URL}/api/monsters`);

  if (!response.ok) {
    throw new Error("Error cargando monstruos");
  }

  return response.json();
}