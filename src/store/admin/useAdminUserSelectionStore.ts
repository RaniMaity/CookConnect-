"use client";

import { create } from "zustand";

type UserId = string | number;

interface AdminUserSelectionStore {
  selectedUserIds: UserId[];
  toggleSelectUser: (userId: UserId) => void;
  toggleSelectAll: (userIds: UserId[]) => void;
  clearSelection: () => void;
}

export const useAdminUserSelectionStore = create<AdminUserSelectionStore>(
  (set, get) => ({
    selectedUserIds: [],

    toggleSelectUser: (userId) => {
      const current = get().selectedUserIds;
      const next = new Set(current);

      if (next.has(userId)) next.delete(userId);
      else next.add(userId);

      set({ selectedUserIds: Array.from(next) });
    },

    toggleSelectAll: (userIds) => {
      const current = new Set(get().selectedUserIds);
      const allSelected =
        userIds.length > 0 && userIds.every((id) => current.has(id));

      if (allSelected) {
        userIds.forEach((id) => current.delete(id));
      } else {
        userIds.forEach((id) => current.add(id));
      }

      set({ selectedUserIds: Array.from(current) });
    },

    clearSelection: () => set({ selectedUserIds: [] }),
  })
);

