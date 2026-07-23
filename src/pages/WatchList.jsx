import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const genreMap = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlist(saved);
  }, []);

  const clearWatchlist = () => {
    localStorage.removeItem("watchlist");
    setWatchlist([]);
  };

  // Helper to check if a movie matches the selected genre
  const matchesGenre = (movie, genre) => {
    if (genre === "All") return true;

    // Check array of IDs (from list endpoints)
    if (movie.genre_ids?.some((id) => genreMap[id] === genre)) return true;

    // Check array of genre objects (from detail endpoint)
    if (movie.genres?.some((g) => g.name === genre)) return true;

    return false;
  };

  const filteredMovies = watchlist.filter((movie) => matchesGenre(movie, selectedGenre));

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-start p-6 pt-24">
      {/* Header & Clear Button */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-center">My Watchlist ❤️</h1>
        {watchlist.length > 0 && (
          <button
            onClick={clearWatchlist}
            className="bg-red-600 hover:bg-red-700 text-sm font-medium px-4 py-2 rounded transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Genre Filter */}
      <div className="mb-8 flex items-center justify-center gap-3">
        <label className="font-semibold text-gray-300">Filter by Genre:</label>
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="bg-gray-800 border border-gray-700 text-white p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <option value="All">All Genres</option>
          {Object.values(genreMap).map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {/* Movie Grid */}
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 w-full max-w-7xl">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="text-gray-400 text-lg text-center mt-12">
          {watchlist.length === 0
            ? "Your watchlist is empty. Go add some movies!"
            : "No movies found in this genre."}
        </p>
      )}
    </div>
  );
};

export default Watchlist;