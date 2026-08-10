"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

import { fetchPlatformBranding } from "@/services/platformSettings.service";
import { usePlatformBrandingStore } from "@/store/usePlatformBrandingStore";

export default function PlatformSettingsInitializer() {
  const hydrateFromSettings = usePlatformBrandingStore((state) => state.hydrateFromSettings);

  const { data } = useQuery({
    queryKey: ["platform-branding"],
    queryFn: fetchPlatformBranding,
    staleTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (data) {
      hydrateFromSettings(data);
    }
  }, [data, hydrateFromSettings]);

  return null;
}
