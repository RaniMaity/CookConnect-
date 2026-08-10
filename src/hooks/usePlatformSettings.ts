import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchPlatformSettings,
  updateIntegrationSettingsSupabaseFn,
  updateNotificationSettingsSupabaseFn,
  updatePermissionsSettingsSupabaseFn,
  updatePlatformSettingsSupabaseFn,
  updateSecuritySettingsSupabaseFn,
  uploadPlatformLogoSupabaseFn,
} from "@/services/platformSettings.service";
import { usePlatformBrandingStore } from "@/store/usePlatformBrandingStore";
import type {
  IntegrationSettings,
  NotificationSettings,
  PermissionsSettings,
  SecuritySettings,
  UpdatePlatformSettingsPayload,
} from "@/types/interface/admin/platformSettings.interface";

export const PLATFORM_SETTINGS_QUERY_KEY = ["platform-settings"];

export const usePlatformSettings = () => {
  const queryClient = useQueryClient();
  const hydrateFromSettings = usePlatformBrandingStore((state) => state.hydrateFromSettings);
  const setBranding = usePlatformBrandingStore((state) => state.setBranding);

  const query = useQuery({
    queryKey: PLATFORM_SETTINGS_QUERY_KEY,
    queryFn: fetchPlatformSettings,
    staleTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (query.data) {
      hydrateFromSettings(query.data);
    }
  }, [query.data, hydrateFromSettings]);

  const onSettingsSuccess = (data: Awaited<ReturnType<typeof fetchPlatformSettings>>) => {
    hydrateFromSettings(data);
    queryClient.setQueryData(PLATFORM_SETTINGS_QUERY_KEY, data);
  };

  const updateGeneralMutation = useMutation({
    mutationFn: (payload: UpdatePlatformSettingsPayload) =>
      updatePlatformSettingsSupabaseFn(payload),
    onSuccess: onSettingsSuccess,
  });

  const updatePermissionsMutation = useMutation({
    mutationFn: (payload: PermissionsSettings) =>
      updatePermissionsSettingsSupabaseFn(payload),
    onSuccess: onSettingsSuccess,
  });

  const updateNotificationsMutation = useMutation({
    mutationFn: (payload: NotificationSettings) =>
      updateNotificationSettingsSupabaseFn(payload),
    onSuccess: onSettingsSuccess,
  });

  const updateIntegrationsMutation = useMutation({
    mutationFn: (payload: IntegrationSettings) =>
      updateIntegrationSettingsSupabaseFn(payload),
    onSuccess: onSettingsSuccess,
  });

  const updateSecurityMutation = useMutation({
    mutationFn: (payload: SecuritySettings) => updateSecuritySettingsSupabaseFn(payload),
    onSuccess: onSettingsSuccess,
  });

  const uploadLogoMutation = useMutation({
    mutationFn: (file: File) => uploadPlatformLogoSupabaseFn(file),
    onSuccess: (logoUrl) => {
      setBranding({ logoUrl });
    },
  });

  return {
    settings: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    updateSettings: updateGeneralMutation.mutateAsync,
    updatePermissions: updatePermissionsMutation.mutateAsync,
    updateNotifications: updateNotificationsMutation.mutateAsync,
    updateIntegrations: updateIntegrationsMutation.mutateAsync,
    updateSecurity: updateSecurityMutation.mutateAsync,
    uploadLogo: uploadLogoMutation.mutateAsync,
    isSavingGeneral: updateGeneralMutation.isPending,
    isSavingPermissions: updatePermissionsMutation.isPending,
    isSavingNotifications: updateNotificationsMutation.isPending,
    isSavingIntegrations: updateIntegrationsMutation.isPending,
    isSavingSecurity: updateSecurityMutation.isPending,
    isUploadingLogo: uploadLogoMutation.isPending,
  };
};
