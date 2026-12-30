import { useEffect, useState } from "react";
import { client } from "@/api/client";
import { AuthContext } from "@/hooks/use-auth";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);

  // ✅ Load token from sessionStorage on refresh
  useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // ✅ Attach token to every request
  useEffect(() => {
    const authInterceptor = client.interceptors.request.use(
      (config) => {
        const storedToken = sessionStorage.getItem("token");

        if (storedToken && !config.headers.Authorization) {
          config.headers.Authorization = `Bearer ${storedToken}`;
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    return () => {
      client.interceptors.request.eject(authInterceptor);
    };
  }, []);

  // ✅ Keep sessionStorage in sync
  useEffect(() => {
    if (token) {
      sessionStorage.setItem("token", token);
    } else {
      sessionStorage.removeItem("token");
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, setToken, user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
