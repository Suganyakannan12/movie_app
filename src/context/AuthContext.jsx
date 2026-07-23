import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user safely from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Failed to parse user from localStorage:", error);
        // If saved data is a plain string, format it safely or remove it
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  // Login handler - always stringify the user object before storing
  const login = (email, password) => {
    return new Promise((resolve) => {
      const user = { email };
      localStorage.setItem("user", JSON.stringify(user));
      setCurrentUser(user);
      resolve(user);
    });
  };

  const signup = (email, password) => {
    return login(email, password);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);