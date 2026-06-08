"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  isAuthenticated: boolean;
  userEmail: string | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      userEmail: null,
      login: (email, password) => {
        const ok = email.toLowerCase() === "matchmaker@tdc.com" && password === "password123";
        if (ok) set({ isAuthenticated: true, userEmail: email });
        return ok;
      },
      logout: () => set({ isAuthenticated: false, userEmail: null })
    }),
    { name: "tdc-auth" }
  )
);
