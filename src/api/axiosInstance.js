import axios from "axios";

// Create Axios instance
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
  headers: {
    Accept: "application/json",
  },
  withCredentials: false, // JWT is sent via header, not cookies
});

// 🔐 Attach JWT token to every request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    // Ensure headers object exists
    config.headers = config.headers || {};

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🚨 Handle 401 ONLY for AUTH-related failures
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || "";

    // ✅ Logout ONLY if authentication itself failed
    if (
      status === 401 &&
      (url.includes("/api/auth") || url.includes("/api/user"))
    ) {
      console.warn("Authentication failed, logging out");

      localStorage.removeItem("token");

      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }

    // ❌ Do NOT logout for resume / business logic errors
    return Promise.reject(error);
  }
);

export default axiosInstance;
