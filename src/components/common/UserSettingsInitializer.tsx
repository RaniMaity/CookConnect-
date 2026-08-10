"use client";

import { useEffect } from "react";
import { useUserSettingsStore } from "@/store/useUserSettingsStore";
import { useExploreStore } from "@/store/useExploreStore";

export default function UserSettingsInitializer() {
  const defaultDiet = useUserSettingsStore((state) => state.defaultDiet);
  const setFilter = useExploreStore((state) => state.setFilter);

  useEffect(() => {
    if (defaultDiet) {
      setFilter("diet", defaultDiet);
    }
  }, [defaultDiet, setFilter]);

  return null;
}
