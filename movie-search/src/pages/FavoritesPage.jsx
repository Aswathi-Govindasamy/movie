// src/pages/FavoritesPage.jsx
import React from "react";
import useFavorites from "../hooks/useFavorites.jsx";
import MovieCard from "../components/MovieCard.jsx";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const fav = useFavorites();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Your Favorites</h2>
        <Link to="/" className="text-sm text-indigo-600">Back to Search</Link>
      </div>

      {fav.list.length === 0 ? (
        <div className="text-gray-600">No favorites yet. Add movies from the search results.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {fav.list.map((m) => (
            <div key={m.imdbID} className="relative">
              <MovieCard movie={m} />
              <button
                onClick={() => fav.toggle(m)}
                className="absolute top-3 right-3 text-2xl"
                title="Remove from favorites"
                aria-label="Remove from favorites"
              >
                <span className="text-yellow-400">⭐</span>
              </button>

              <button
                onClick={() => fav.toggle(m)}
                className="absolute top-3 left-3 bg-white p-1 rounded shadow"
                title="Remove from favorites"
                aria-hidden
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
