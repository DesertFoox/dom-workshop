import { create } from "zustand";

interface SlideState {
    slideIndex: number;
    setSlideIndex: (idx: number) => void;
    maxSlides: number;
    setMaxSlides: (n: number) => void;
    theme: "light" | "dark";
    toggleTheme: () => void;
}

export const useWorkshopStore = create<SlideState>((set) => ({
    slideIndex: 0,
    setSlideIndex: (idx) => set({ slideIndex: idx }),
    maxSlides: 6,
    setMaxSlides: (n) => set({ maxSlides: n }),
    theme: (localStorage.getItem("theme") as "light" | "dark") || "dark",
    toggleTheme: () =>
        set((s) => {
            const next = s.theme === "dark" ? "light" : "dark";
            localStorage.setItem("theme", next);
            return { theme: next };
        })
}));

