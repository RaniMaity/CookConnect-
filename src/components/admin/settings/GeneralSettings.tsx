"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ChevronDown } from "lucide-react";
import { toast } from "sonner";

import LogoUploader from "@/components/admin/settings/LogoUploader";
import SettingsPanelShell from "@/components/admin/settings/SettingsPanelShell";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { usePlatformBrandingStore } from "@/store/usePlatformBrandingStore";
import { DEFAULT_LOGO_PATH } from "@/lib/site.config";
import { timezoneOptions } from "@/services/json/settinginput";
import { generalSettingsSchema } from "@/services/validation/settings.validation";
import { getSupabaseErrorMessage } from "@/lib/error-message";
import type { PlatformSettingsFormValues } from "@/types/interface/admin/platformSettings.interface";

export default function GeneralSettings() {
  const [isResettingLogo, setIsResettingLogo] = useState(false);
  const logoUrl = usePlatformBrandingStore((state) => state.logoUrl);
  const setBranding = usePlatformBrandingStore((state) => state.setBranding);

  const {
    settings,
    isLoading,
    updateSettings,
    uploadLogo,
    isSavingGeneral,
    isUploadingLogo,
  } = usePlatformSettings();

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<PlatformSettingsFormValues>({
    resolver: yupResolver(generalSettingsSchema),
    defaultValues: {
      platformName: "CookConnect+",
      timezone: "Asia/Kolkata (IST)",
      logoUrl: "",
    },
    values: settings
      ? {
          platformName: settings.platformName,
          timezone: settings.timezone,
          logoUrl: settings.logoUrl,
        }
      : undefined,
  });

  useEffect(() => {
    setValue("logoUrl", logoUrl);
  }, [logoUrl, setValue]);

  const onSubmit = async (formData: PlatformSettingsFormValues) => {
    try {
      await updateSettings({
        platformName: formData.platformName.trim(),
        timezone: formData.timezone,
        logoUrl: logoUrl.trim() || DEFAULT_LOGO_PATH,
      });
      toast.success("General settings updated successfully!");
    } catch (err: unknown) {
      toast.error(getSupabaseErrorMessage(err, "Failed to update settings"));
    }
  };

  const handleLogoUpload = async (file: File) => {
    try {
      const uploadedUrl = await uploadLogo(file);
      setBranding({ logoUrl: uploadedUrl });
      setValue("logoUrl", uploadedUrl);

      await updateSettings({
        platformName: getValues("platformName").trim(),
        timezone: getValues("timezone"),
        logoUrl: uploadedUrl,
      });

      toast.success("Logo updated everywhere!");
    } catch (err: unknown) {
      toast.error(getSupabaseErrorMessage(err, "Failed to upload logo"));
    }
  };

  const handleResetToDefaultLogo = async () => {
    try {
      setIsResettingLogo(true);
      setBranding({ logoUrl: DEFAULT_LOGO_PATH });
      setValue("logoUrl", DEFAULT_LOGO_PATH);

      await updateSettings({
        platformName: getValues("platformName").trim(),
        timezone: getValues("timezone"),
        logoUrl: DEFAULT_LOGO_PATH,
      });

      toast.success("Default logo restored from public/logo.png");
    } catch (err: unknown) {
      toast.error(getSupabaseErrorMessage(err, "Failed to reset logo"));
    } finally {
      setIsResettingLogo(false);
    }
  };

  return (
    <SettingsPanelShell
      title="General Settings"
      description="Update your platform's basic identity and localization."
      isLoading={isLoading}
      isSaving={isSavingGeneral}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="grid grid-cols-2 gap-8">
        <div>
          <label className="mb-3 block text-[14px] font-semibold text-foreground">
            Platform Name
          </label>
          <input
            type="text"
            {...register("platformName")}
            className="h-[54px] w-full rounded-[8px] border border-border bg-background px-4 text-[15px] text-foreground outline-none transition focus:border-primary"
          />
          {errors.platformName && (
            <p className="mt-2 text-sm text-red-500">{errors.platformName.message}</p>
          )}
        </div>

        <div>
          <label className="mb-3 block text-[14px] font-semibold text-foreground">
            System Time Zone
          </label>
          <div className="relative">
            <select
              {...register("timezone")}
              className="h-[54px] w-full appearance-none rounded-[8px] border border-border bg-background px-4 pr-12 text-[15px] text-foreground outline-none transition focus:border-primary cursor-pointer"
            >
              {timezoneOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
          </div>
          {errors.timezone && (
            <p className="mt-2 text-sm text-red-500">{errors.timezone.message}</p>
          )}
        </div>
      </div>

      <div className="mt-10">
        <label className="mb-3 block text-[14px] font-semibold text-foreground">
          Platform Logo
        </label>
        <LogoUploader
          logoUrl={logoUrl}
          isUploading={isUploadingLogo}
          isResetting={isResettingLogo}
          onUpload={handleLogoUpload}
          onResetToDefault={handleResetToDefaultLogo}
        />
      </div>
    </SettingsPanelShell>
  );
}
