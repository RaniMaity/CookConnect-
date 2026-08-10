import { create } from "zustand";
import { DEFAULT_LOGO_PATH, resolveBrandLogoUrl } from "@/lib/site.config";
import { DEFAULT_PLATFORM_SETTINGS } from "@/services/platformSettings.service";
import type { PlatformSettings } from "@/types/interface/admin/platformSettings.interface";

interface PlatformBrandingStore {
  platformName: string;
  logoUrl: string;
  timezone: string;
  isHydrated: boolean;
  hydrateFromSettings: (settings: PlatformSettings) => void;
  setBranding: (patch: Partial<Pick<PlatformSettings, "platformName" | "logoUrl" | "timezone">>) => void;
}

export const usePlatformBrandingStore = create<PlatformBrandingStore>((set) => ({
  platformName: DEFAULT_PLATFORM_SETTINGS.platformName,
  logoUrl: DEFAULT_LOGO_PATH,
  timezone: DEFAULT_PLATFORM_SETTINGS.timezone,
  isHydrated: false,

  hydrateFromSettings: (settings) =>
    set({
      platformName: settings.platformName || DEFAULT_PLATFORM_SETTINGS.platformName,
      logoUrl: resolveBrandLogoUrl(settings.logoUrl),
      timezone: settings.timezone || DEFAULT_PLATFORM_SETTINGS.timezone,
      isHydrated: true,
    }),

  setBranding: (patch) => set((state) => ({ ...state, ...patch })),
}));
