import { create } from "zustand";
import { useAdminUserSelectionStore } from "./useAdminUserSelectionStore";

interface AdminUserStore {
  page: number;
  limit: number;

  search: string;
  role: string;
  status: string;

  setPrev: () => void;
  setNext: () => void;

  setPage: (page: number) => void;
  setLimit: (limit: number) => void;

  setSearch: (search: string) => void;
  setRole: (role: string) => void;
  setStatus: (status: string) => void;
}

export const useAdminUserStore = create<AdminUserStore>((set, get) => ({
  page: 1,
  limit: 10,

  search: "",
  role: "ALL",
  status: "ALL",

  setPrev: () => {
    if (get().page > 1) {
      useAdminUserSelectionStore.getState().clearSelection();
      set({
        page: get().page - 1,
      });
    }
  },

  setNext: () => {
    useAdminUserSelectionStore.getState().clearSelection();
    set({
      page: get().page + 1,
    });
  },

  setPage: (page) => {
    useAdminUserSelectionStore.getState().clearSelection();
    set({
      page,
    });
  },

  setLimit: (limit) => {
    useAdminUserSelectionStore.getState().clearSelection();
    set({
      limit,
      page: 1,
    });
  },

  setSearch: (search) => {
    useAdminUserSelectionStore.getState().clearSelection();
    set({
      search,
      page: 1,
    });
  },

  setRole: (role) => {
    useAdminUserSelectionStore.getState().clearSelection();
    set({
      role,
      page: 1,
    });
  },

  setStatus: (status) => {
    useAdminUserSelectionStore.getState().clearSelection();
    set({
      status,
      page: 1,
    });
  },
}));
