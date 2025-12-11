// src/App.jsx
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import SearchPage from "./pages/SearchPage.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-50 p-6">
      <header className="flex items-center justify-between mb-8 max-w-6xl mx-auto">
        <Link to="/" className="text-2xl font-bold">Movies Search</Link>
        <nav className="space-x-4">
          <Link to="/" className="text-sm text-gray-700">Search</Link>
          <Link to="/favorites" className="text-sm text-gray-700">Favorites</Link>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/movie/:imdbID" element={<MovieDetails />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
    </div>
  );
}
