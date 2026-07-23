// src/components/Navbar.jsx
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-20 bg-black/80 backdrop-blur-md text-white p-4 flex justify-between items-center shadow-md">
      <Link to="/moviehub" className="text-2xl font-bold text-red-500">
        🎥 MovieHub
      </Link>

      <div className="flex gap-6 items-center text-gray-300">
        <Link
          to="/moviehub"
          className={location.pathname === "/moviehub" ? "text-white font-semibold" : "hover:text-white"}
        >
          Movie Hub
        </Link>
        <Link
          to="/watchlist"
          className={location.pathname === "/watchlist" ? "text-white font-semibold" : "hover:text-white"}
        >
          Watchlist
        </Link>

        {currentUser && (
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1.5 rounded font-medium transition-colors"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;