// src/pages/MovieDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/omdbService.jsx";
import useFavorites from "../hooks/useFavorites.jsx";

export default function MovieDetails() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fav = useFavorites();

  useEffect(() => {
    if (!imdbID) return;
    let mounted = true;
    async function fetchMovie() {
      setLoading(true);
      setError("");
      try {
        const data = await getMovieDetails(imdbID);
        if (mounted) setMovie(data);
      } catch (err) {
        if (mounted) setError(err.message || "Failed to load movie");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchMovie();
    return () => { mounted = false; };
  }, [imdbID]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!movie) return null;

  const isFav = fav.isFav(movie.imdbID);

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3">
          {movie.Poster && movie.Poster !== "N/A" ? (
            <img src={movie.Poster} alt={movie.Title} className="w-full object-contain rounded" />
          ) : (
            <div className="h-64 flex items-center justify-center bg-gray-100 rounded">No Image</div>
          )}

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
            className={
              "mt-4 w-full px-4 py-3 rounded-lg font-semibold transition " +
              (isFav ? "bg-yellow-400 text-black hover:bg-yellow-500" : "bg-indigo-600 text-white hover:bg-indigo-700")
            }
            aria-pressed={isFav}
          >
            {isFav ? "★ Favorited — Remove" : "Add to Favorites"}
          </button>
        </div>

        <div className="md:flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">
              {movie.Title} <span className="text-gray-500">({movie.Year})</span>
            </h1>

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
              className="text-2xl"
              title={isFav ? "Remove from favorites" : "Add to favorites"}
            >
              {isFav ? <span className="text-yellow-400">⭐</span> : <span className="text-gray-300 hover:text-yellow-400">⭐</span>}
            </button>
          </div>

          <p className="mt-2 text-sm text-gray-700">{movie.Genre}</p>
          <p className="mt-4">{movie.Plot}</p>

          <div className="mt-4">
            <h3 className="font-semibold">Cast</h3>
            <p className="text-sm text-gray-700">{movie.Actors}</p>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold">Ratings</h3>
            <ul className="text-sm text-gray-700 list-disc ml-6">
              {movie.Ratings && movie.Ratings.map((r) => (
                <li key={`${r.Source}-${r.Value}`}>{r.Source}: {r.Value}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
