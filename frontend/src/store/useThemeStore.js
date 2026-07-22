import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("heyraa-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("heyraa-theme", theme);
    set({ theme });
  },
}));
