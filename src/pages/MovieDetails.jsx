// src/pages/MovieDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    setLoading(true);
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch movie details");
        return res.json();
      })
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching movie details:", err);
        setError("Could not load movie details.");
        setLoading(false);
      });
  }, [id, API_KEY]);

  if (loading) {
    return <div className="text-center text-white pt-24 min-h-screen bg-gray-900">Loading details...</div>;
  }

  if (error || !movie) {
    return (
      <div className="text-center text-white pt-24 min-h-screen bg-gray-900">
        <p className="text-red-400">{error || "Movie not found."}</p>
        <Link to="/moviehub" className="text-gray-400 underline mt-4 inline-block">← Back to Movie Hub</Link>
      </div>
    );
  }

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image+Available";

  return (
    <div className="bg-gray-900 min-h-screen text-white p-4 pt-24 max-w-6xl mx-auto">
      <Link to="/moviehub" className="text-gray-400 hover:text-white transition-colors mb-4 inline-block">
        ← Back
      </Link>

      <div className="flex flex-col md:flex-row mt-4 gap-8">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full md:w-1/3 rounded-lg shadow-lg object-cover max-h-[500px]"
        />

        <div className="flex flex-col gap-4 md:w-2/3">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>{movie.release_date}</span>
            <span>•</span>
            <span className="text-yellow-400 font-semibold">⭐ {movie.vote_average?.toFixed(1)}/10</span>
          </div>

          <p className="text-gray-300 leading-relaxed text-base">{movie.overview}</p>

          {movie.genres && movie.genres.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs font-medium border border-gray-700"
                >
                  {g.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;