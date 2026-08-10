// store/useGroceryStore.ts
import { create } from "zustand";

interface GroceryState {
  isModalOpen: boolean;
  activeListId: string | null;
  openModal: (listId: string) => void;
  closeModal: () => void;
}

export const useGroceryStore = create<GroceryState>((set) => ({
  isModalOpen: false,
  activeListId: null,
  openModal: (listId) => set({ isModalOpen: true, activeListId: listId }),
  closeModal: () => set({ isModalOpen: false, activeListId: null }),
}));