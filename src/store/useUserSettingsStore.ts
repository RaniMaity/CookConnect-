import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UserNotificationSettings {
  recipeLikes: boolean;
  recipeComments: boolean;
  recipeSaved: boolean;
}

interface UserSettingsState {
  defaultDiet: string;
  notifications: UserNotificationSettings;
  setDefaultDiet: (diet: string) => void;
  setNotification: (key: keyof UserNotificationSettings, value: boolean) => void;
  setNotifications: (notifications: UserNotificationSettings) => void;
}

const defaultNotifications: UserNotificationSettings = {
  recipeLikes: true,
  recipeComments: true,
  recipeSaved: true,
};

export const useUserSettingsStore = create<UserSettingsState>()(
  persist(
    (set) => ({
      defaultDiet: "all",
      notifications: defaultNotifications,
      setDefaultDiet: (diet) => set({ defaultDiet: diet }),
      setNotification: (key, value) =>
        set((state) => ({
          notifications: { ...state.notifications, [key]: value },
        })),
      setNotifications: (notifications) => set({ notifications }),
    }),
    {
      name: "cookconnect-user-settings",
    }
  )
);
