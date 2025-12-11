// src/components/MovieCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import useFavorites from "../hooks/useFavorites.jsx";

export default function MovieCard({ movie }) {
  const fav = useFavorites();
  const isFav = fav.isFav(movie.imdbID);

  return (
    <div className="relative bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-200 border border-gray-100">
      {/* Favorite Star */}
      <button
        onClick={() =>
          fav.toggle({
            imdbID: movie.imdbID,
            Title: movie.Title,
            Year: movie.Year,
            Poster: movie.Poster,
            Type: movie.Type,
          })
        }
        className="absolute top-3 right-3 text-2xl"
        title={isFav ? "Remove from favorites" : "Add to favorites"}
        aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
      >
        {isFav ? (
          <span className="text-yellow-400 drop-shadow-sm">⭐</span>
        ) : (
          <span className="text-gray-300 hover:text-yellow-400">⭐</span>
        )}
      </button>

      {/* Poster */}
      <div className="h-64 flex items-center justify-center mb-3 overflow-hidden rounded-lg bg-gray-100">
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img src={movie.Poster} alt={movie.Title} className="h-full w-full object-cover" />
        ) : (
          <div className="text-gray-400">No Image</div>
        )}
      </div>

      <h3 className="font-semibold text-lg leading-tight mb-1">{movie.Title}</h3>
      <p className="text-sm text-gray-600 mb-3">{movie.Year} • {movie.Type}</p>

      <Link
        to={`/movie/${movie.imdbID}`}
        className="block text-center px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
      >
        Details
      </Link>
    </div>
  );
}
