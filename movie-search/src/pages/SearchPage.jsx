// src/pages/SearchPage.jsx
import React, { useEffect, useState } from "react";
import { searchMovies } from "../services/omdbService.jsx";
import MovieCard from "../components/MovieCard.jsx";
import { Link } from "react-router-dom";

const TYPES = [
  { label: "All", value: "" },
  { label: "Movie", value: "movie" },
  { label: "Series", value: "series" },
  { label: "Episode", value: "episode" },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) return;
    fetchResults();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, page]);

  async function fetchResults() {
    setLoading(true);
    setError("");
    try {
      const data = await searchMovies(query, type, page);
      // dedupe by imdbID (avoid duplicate-key warning)
      const unique = Array.from(new Map((data.Search || []).map(m => [m.imdbID, m])).values());
      setResults(unique);
      setTotalResults(Number(data.totalResults || unique.length || 0));
    } catch (err) {
      setResults([]);
      setTotalResults(0);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function onSearch(e) {
    e?.preventDefault();
    setError("");
    if (!query || !query.trim()) {
      setError("Please enter a search term");
      return;
    }
    if (query.trim().length < 2) {
      setError("Please enter at least 2 characters");
      return;
    }
    setPage(1);
    fetchResults();
  }

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div>
      <form onSubmit={onSearch} className="flex gap-2 mb-6 items-start">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 p-3 border rounded-lg text-lg"
          placeholder="Search movies, e.g. Batman"
        />
        <button type="submit" className="px-5 py-3 bg-indigo-600 text-white rounded-lg shadow">Search</button>
      </form>

      <div className="flex items-center gap-4 mb-6">
        <label className="flex items-center gap-2">
          <span className="font-medium">Type:</span>
          <select
            value={type}
            onChange={(e) => { setType(e.target.value); setPage(1); }}
            className="p-2 border rounded"
          >
            {TYPES.map((t) => (
              <option key={t.value || "all"} value={t.value}>{t.label}</option>
            ))}
          </select>
        </label>

        <div className="ml-auto">
          <Link to="/favorites" className="text-sm text-gray-700 underline">Favorites (saved locally)</Link>
        </div>
      </div>

      {loading && <div className="text-center py-10">Loading...</div>}
      {error && <div className="text-red-600 mb-4">{error}</div>}
      {!loading && !error && results && results.length === 0 && (
        <div className="text-gray-600">No results. Try another search.</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {results.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            className="px-3 py-1 border rounded"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >Prev</button>

          <span>Page {page} / {totalPages || 1}</span>

          <button
            className="px-3 py-1 border rounded"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >Next</button>
        </div>
      )}
    </div>
  );
}
