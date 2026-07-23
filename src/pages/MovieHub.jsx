
import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const MovieHub = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState(""); // 🔍 Search Query State
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // Fetch movies (Popular OR Search results)
  const fetchMovies = async (pageNumber, query = "") => {
    setLoading(true);
    try {
      // Switch endpoint based on whether user typed a search query
      const endpoint = query.trim()
        ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${pageNumber}`
        : `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${pageNumber}`;

      const res = await fetch(endpoint);
      const data = await res.json();
      setMovies(data.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(page, searchQuery);
  }, [page, searchQuery]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setPage(1); // Reset to page 1 when searching
  };

  const handleNext = () => {
    if (page < 3) {
      setPage((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white p-6 pt-24">
      <h1 className="text-3xl font-bold mb-6 text-center">🎬 Movie Hub</h1>

      {/* 🔍 Search Input Bar */}
      <div className="max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
        />
      </div>

      {loading ? (
        <div className="text-center text-gray-400 my-20">Loading movies...</div>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-400 my-20">No movies found. Try searching something else!</div>
      )}

      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-4 mt-10">
        <button
          onClick={handlePrev}
          disabled={page === 1 || loading}
          className={`px-4 py-2 rounded font-medium transition-colors ${
            page === 1 || loading
              ? "bg-gray-700 text-gray-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          Prev
        </button>

        <span className="text-lg text-gray-300">Page {page} of 3</span>

        <button
          onClick={handleNext}
          disabled={page === 3 || loading}
          className={`px-4 py-2 rounded font-medium transition-colors ${
            page === 3 || loading
              ? "bg-gray-700 text-gray-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default MovieHub;