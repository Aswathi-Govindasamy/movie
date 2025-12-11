// src/services/omdbService.jsx
export const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
export const BASE_URL = "https://www.omdbapi.com/";

function buildUrl(params) {
  const searchParams = new URLSearchParams(params);
  return `${BASE_URL}?${searchParams.toString()}`;
}

export async function searchMovies(searchTerm, type = "", page = 1) {
  if (!searchTerm || !String(searchTerm).trim()) {
    throw new Error("Search term is required");
  }
  const normalized = String(searchTerm).trim();
  if (normalized.length < 2) {
    throw new Error("Please enter at least 2 characters for search");
  }

  const safePage = page && String(page).trim() ? page : 1;
  const params = { apikey: API_KEY, s: normalized, page: safePage };
  if (type) params.type = type;

  const url = buildUrl(params);
  console.log("API Request URL:", url);

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Network error: ${res.status}`);
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error || "OMDB returned an error");
  return data;
}

export async function getMovieDetails(id) {
  if (!id) throw new Error("Movie id is required");
  const params = { apikey: API_KEY, i: id, plot: "full" };
  const url = buildUrl(params);
  console.log("API Request URL:", url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Network error: ${res.status}`);
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error || "OMDB error");
  return data;
}
