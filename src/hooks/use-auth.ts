import { createContext, use } from "react";

type User = {
  userId: string;
  name: string;
  email: string;
  isAdmin: boolean;
  userType: string;
  ppcno: string;
  isDgm: boolean;
  isCm: boolean;
};

export const AuthContext = createContext<
  | {
      token: string | null;
      setToken: (token: string | null) => void;
      user: User | null;
      setUser: (user: User | null) => void;
    }
  | undefined
>(undefined);

export const useAuth = () => {
  const authContext = use(AuthContext);
  if (!authContext) {
    throw new Error("useAuth must be used within a AuthProvider");
  }
  return authContext;
};
