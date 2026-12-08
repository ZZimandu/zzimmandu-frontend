"use client";

import { createContext, useState, type ReactNode } from "react";

type AuthContextValue = {
  token: string;
  setToken: (token: string) => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState("");

  return <AuthContext value={{ token, setToken }}>{children}</AuthContext>;
}
