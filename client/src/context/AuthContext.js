import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

// React Context lets any component read the logged-in user without passing
// props down through every level. This is our single source of truth for auth.
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until we've checked storage

  // On first load, restore the user from localStorage so a page refresh
  // doesn't log you out.
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  // Shared helper: save user + token to state and localStorage.
  const saveSession = (data) => {
    const { token, ...userInfo } = data;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userInfo));
    setUser(userInfo);
  };

  // Call the backend to create an account, then log in.
  const register = async (name, email, password) => {
    const { data } = await api.post("/auth/register", { name, email, password });
    saveSession(data);
  };

  // Call the backend to verify credentials, then log in.
  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    saveSession(data);
  };

  // Clear everything.
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Small convenience hook so components just call useAuth().
export const useAuth = () => useContext(AuthContext);
