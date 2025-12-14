// src/context/AuthContext.js
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("accessToken") || null
  );
  const [isAdmin, setIsAdmin] = useState(
    localStorage.getItem("isAdmin") === "true"
  );

  const login = (token, adminFlag) => {
    setAccessToken(token);
    setIsAdmin(!!adminFlag);
    localStorage.setItem("accessToken", token);
    localStorage.setItem("isAdmin", adminFlag ? "true" : "false");
  };

  const logout = () => {
    setAccessToken(null);
    setIsAdmin(false);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("isAdmin");
  };

  const isLoggedIn = !!accessToken;

  return (
    <AuthContext.Provider
      value={{ accessToken, isLoggedIn, isAdmin, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
