import { create } from "zustand";
import { IUser } from "../@types/database";

interface AuthState {
    user: IUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    setUser: (user: IUser | null) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
    logout: () => set({ user: null, isAuthenticated: false }),
}));
