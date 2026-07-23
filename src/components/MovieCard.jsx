// src/components/MovieCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  if (!movie) return null;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const addToWatchlist = (e) => {
    e.stopPropagation(); // prevent navigation when clicking button
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    const exists = saved.find((m) => m.id === movie.id);
    if (!exists) {
      saved.push(movie);
      localStorage.setItem("watchlist", JSON.stringify(saved));
      alert(`${movie.title} added to Watchlist ❤️`);
    } else {
      alert("Already in Watchlist!");
    }
  };

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="bg-gray-800 p-3 rounded-lg shadow-lg hover:scale-105 transition-transform cursor-pointer"
    >
      <img
        src={posterUrl}
        alt={movie.title}
        className="w-full h-[350px] object-cover rounded-md"
      />
      <div className="mt-2 flex flex-col gap-1">
        <h2 className="text-lg font-semibold truncate">{movie.title}</h2>
        <p className="text-sm text-gray-400">{movie.release_date}</p>
        <button
          onClick={addToWatchlist}
          className="mt-1 bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-sm"
        >
          ❤️ Add to Watchlist
        </button>
      </div>
    </div>
  );
};

export default MovieCard;