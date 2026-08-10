import { create } from "zustand";

export interface DiscoveryFilters {
  searchQuery: string;
  cuisine: string;
  maxPrepTime: number | null;
  difficulty: string;
}

interface DiscoveryState {
  filters: DiscoveryFilters;
  setSearchQuery: (query: string) => void;
  setCuisine: (cuisine: string) => void;
  setMaxPrepTime: (time: number | null) => void;
  setDifficulty: (difficulty: string) => void;
  resetFilters: () => void;
}

const initialFilters: DiscoveryFilters = {
  searchQuery: "",
  cuisine: "All Cuisines",
  maxPrepTime: null,
  difficulty: "All levels",
};

export const useDiscoveryStore = create<DiscoveryState>((set) => ({
  filters: initialFilters,
  setSearchQuery: (query) =>
    set((state) => ({ filters: { ...state.filters, searchQuery: query } })),
  setCuisine: (cuisine) =>
    set((state) => ({ filters: { ...state.filters, cuisine } })),
  setMaxPrepTime: (time) =>
    set((state) => ({ filters: { ...state.filters, maxPrepTime: time } })),
  setDifficulty: (difficulty) =>
    set((state) => ({ filters: { ...state.filters, difficulty } })),
  resetFilters: () => set({ filters: initialFilters }),
}));