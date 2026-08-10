import { create } from "zustand";

interface GlobalSearchStore {
  searchQuery: string;
  isSearchOpen: boolean;
  setSearchQuery: (query: string) => void;
  setIsSearchOpen: (isOpen: boolean) => void;
  resetSearch: () => void;
}

export const useAdminGlobalSearchStore = create<GlobalSearchStore>((set) => ({
  searchQuery: "",
  isSearchOpen: false,
  setSearchQuery: (searchQuery) => 
    set({ searchQuery: searchQuery || "", isSearchOpen: (searchQuery || "").trim().length > 0 }),
  setIsSearchOpen: (isSearchOpen) => set({ isSearchOpen }),
  resetSearch: () => set({ searchQuery: "", isSearchOpen: false }),
}));