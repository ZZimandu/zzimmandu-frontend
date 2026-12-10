"use client";
import axios from "axios";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { api } from "@/app/lib/api";

type User = { memberId: number; email: string };

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Restores the session on every page load. The httpOnly cookie is sent
  // automatically, so no token is stored in the browser.
  useEffect(() => {
    api
      .get<User>("/api/auth/me", { skipAuthRedirect: true } as object)
      .then((res) => setUser(res.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    // Throws on a non-2xx response, so the login form must catch it
    const { data } = await axios.post<{ user: User }>("/api/login", {
      email,
      password,
    });
    setUser(data.user);
  };

  const logout = async () => {
    try {
      await axios.post("/api/logout");
    } finally {
      setUser(null);
      router.push("/auth/login");
    }
  };

  return (
    <AuthContext value={{ user, loading, login, logout }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
