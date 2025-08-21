const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080/api";

export async function fetchRecipes(page = 1, limit = 15) {
  const res = await fetch(`${BASE_URL}/recipes?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch recipes");
  return res.json();
}

export async function searchRecipes(filters = {}, page = 1, limit = 15) {
  const params = new URLSearchParams();
  for (const key in filters) {
    if (filters[key]) params.append(key, filters[key]);
  }
  params.append("page", page);
  params.append("limit", limit);
  const res = await fetch(`${BASE_URL}/recipes/search?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to search recipes");
  return res.json();
}
