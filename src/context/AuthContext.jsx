import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import { authApi } from "../api/authApi";

const AuthContext = createContext(null);

// ✅ Hook export (Vite-safe)
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Refresh user safely (NO forced logout on transient failure)
  const refreshUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
      const response = await authApi.getProfile();
      const userData = response.data;

      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);

      return userData;
    } catch (error) {
      console.error("Failed to refresh user:", error);

      // ❗ Do NOT immediately logout here
      // Let axios interceptor handle real auth failures
      return null;
    }
  };

  // ✅ Restore auth state on page load / refresh
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (token && storedUser) {
        setUser(JSON.parse(storedUser));
        await refreshUser(); // 🔥 WAIT for backend sync
      } else {
        setUser(null);
      }

      setLoading(false);
    };

    initializeAuth();
  }, []);

  // ✅ Login
  const login = (userData, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, loading, refreshUser }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
