"use client";

import { createContext, useContext, type ReactNode } from "react";

export type AuthUser = {
  name: string;
};

export type AuthState = {
  user: AuthUser | null;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children, value }: { children: ReactNode; value?: AuthState }) {
  const state: AuthState = value ?? { user: null };
  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  return ctx ?? { user: null };
}
