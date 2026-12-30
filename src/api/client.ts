import axios from "axios";

export const config = {
  apiBaseUrl: import.meta.env.VITE_API_URL,
};

export const client = axios.create({
  baseURL: config.apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Attach interceptor immediately (VERY IMPORTANT)
client.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");

    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);
