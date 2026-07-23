// src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const navigate = useNavigate();
  const { login, signup, currentUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  // Validation Error States
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState("");

  const movieImages = [
    "https://image.tmdb.org/t/p/original/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg",
    "https://image.tmdb.org/t/p/original/6KErczPBROQty7QoIsaa6wJYXZi.jpg",
    "https://image.tmdb.org/t/p/original/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg",
  ];

  useEffect(() => {
    if (currentUser) {
      navigate("/moviehub");
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % movieImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [movieImages.length]);

  // Netflix-style Input Validation Helper
  const validateForm = () => {
    let isValid = true;
    setEmailError("");
    setPasswordError("");
    setAuthError("");

    // Email Regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError("Please enter a valid email address.");
      isValid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email format (e.g., name@example.com).");
      isValid = false;
    }

    // Password length check
    if (!password) {
      setPasswordError("Your password must contain between 6 and 60 characters.");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("Your password must contain at least 6 characters.");
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Block submission if fields are invalid
    if (!validateForm()) return;

    try {
      setLoading(true);
      if (isSigningUp) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
      navigate("/moviehub");
    } catch (err) {
      // Handles incorrect credentials error from Auth
      setAuthError("Invalid email or password. Please try again or create a new account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex justify-center items-center h-screen overflow-hidden bg-black text-white">
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        {movieImages.map((src, index) => (
          <img
            key={index}
            src={src}
            alt="backdrop"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black"></div>
      </div>

      {/* Netflix Style Login Card */}
      <div className="relative z-10 bg-black/85 p-10 rounded-xl shadow-2xl w-full max-w-md text-white backdrop-blur-md border border-gray-800">
        <h1 className="text-3xl font-bold mb-6 text-white">
          {isSigningUp ? "Sign Up" : "Sign In"}
        </h1>

        {/* Auth Error Banner */}
        {authError && (
          <div className="bg-[#e87c03] text-white text-sm p-3 rounded mb-4 font-medium">
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email Input Field */}
          <div>
            <input
              type="text"
              placeholder="Email address"
              className={`w-full p-4 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none border-b-2 transition-all ${
                emailError ? "border-red-500" : "border-transparent focus:border-red-500"
              }`}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError("");
              }}
            />
            {emailError && (
              <p className="text-red-500 text-xs mt-1 font-medium">{emailError}</p>
            )}
          </div>

          {/* Password Input Field */}
          <div>
            <input
              type="password"
              placeholder="Password"
              className={`w-full p-4 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none border-b-2 transition-all ${
                passwordError ? "border-red-500" : "border-transparent focus:border-red-500"
              }`}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) setPasswordError("");
              }}
            />
            {passwordError && (
              <p className="text-red-500 text-xs mt-1 font-medium">{passwordError}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            disabled={loading}
            type="submit"
            className="mt-4 bg-[#e50914] hover:bg-[#f6121d] disabled:opacity-50 text-white py-3 rounded font-bold text-base transition duration-200"
          >
            {loading ? "Please wait..." : isSigningUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        {/* Toggle Mode */}
        <div className="mt-8 text-gray-400 text-sm">
          {isSigningUp ? "Already subscribed?" : "New to MovieHub?"}{" "}
          <button
            type="button"
            onClick={() => {
              setIsSigningUp(!isSigningUp);
              setEmailError("");
              setPasswordError("");
              setAuthError("");
            }}
            className="text-white font-semibold hover:underline bg-transparent border-0 p-0 ml-1"
          >
            {isSigningUp ? "Sign in now." : "Sign up now."}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;