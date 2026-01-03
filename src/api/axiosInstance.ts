import axios from "axios";

// Use relative URL in development (works with Vite proxy) or absolute URL for production
const baseURL = import.meta.env.DEV 
  ? "/api"  // Relative path - Vite proxy will handle it
  : "http://localhost:9000/api";  // Absolute URL for production

const axiosInstance = axios.create({
  baseURL,
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    config.headers["X-Access-Reason"] = "TREATMENT";
  }
  return config;
});

export default axiosInstance;
