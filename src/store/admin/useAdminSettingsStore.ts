import { create } from "zustand";

interface AdminSettingsStore {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
}

export const useAdminSettingsStore = create<AdminSettingsStore>((set) => ({
  activeTab: "general",
  setActiveTab: (activeTab) => set({ activeTab }),
}));
