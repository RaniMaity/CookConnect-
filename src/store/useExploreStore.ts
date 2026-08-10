import { create } from "zustand";
import { ExploreFilters } from "@/services/explore.service";

interface ExploreStore {
  viewMode: "grid" | "list";
  showAdvanced: boolean;
  setViewMode: (mode: "grid" | "list") => void;
  toggleAdvanced: () => void;
  filters: ExploreFilters;
  setFilter: <K extends keyof ExploreFilters>(key: K, value: ExploreFilters[K]) => void;
  resetFilters: () => void;
}

const initialFilters: ExploreFilters = {
  search: "",
  cuisine: "all",
  category: "all",
  difficulty: "all",
  maxTime: 0,
  maxCalories: 0,
  highProtein: false,
  minRating: 0,
  sortBy: "newest",
  diet: "all",
};

export const useExploreStore = create<ExploreStore>((set) => ({
  viewMode: "grid",
  showAdvanced: false,
  setViewMode: (mode) => set({ viewMode: mode }),
  toggleAdvanced: () => set((state) => ({ showAdvanced: !state.showAdvanced })),
  filters: initialFilters,
  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),
  resetFilters: () => set({ filters: initialFilters }),
}));