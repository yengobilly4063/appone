import { create } from "zustand";

type User = {
    $id: string;
    email?: string;
};

type UserStore = {
    user: User | null;
    isAuthChecked: boolean;
    setIsAuthChecked: (isChecked: boolean) => void;
    setUser: (user: any) => void;
    login: (user: any) => void;
    register: (user: any) => void;
    logout: () => void;
};

export const userStore = create<UserStore>()((set) => ({
    user: null,
    isAuthChecked: false,
    setIsAuthChecked: (isChecked) => set({ isAuthChecked: isChecked }),
    setUser: (user) => set({ user }),
    login: (user) => set({ user }),
    register: (user) => set({ user }),
    logout: () => set({ user: null }),
}));
