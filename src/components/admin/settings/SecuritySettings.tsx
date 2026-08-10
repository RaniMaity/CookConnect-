"use client";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";

import SettingsPanelShell from "@/components/admin/settings/SettingsPanelShell";
import SettingsToggleRow from "@/components/admin/settings/SettingsToggleRow";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { securityNumberFields, securityToggleFields } from "@/services/json/input-fields/settings.input";
import { securitySettingsSchema } from "@/services/validation/settings.validation";
import { getSupabaseErrorMessage } from "@/lib/error-message";
import type { SecuritySettings } from "@/types/interface/admin/platformSettings.interface";

export default function SecuritySettings() {
  const { settings, isLoading, updateSecurity, isSavingSecurity } = usePlatformSettings();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SecuritySettings>({
    resolver: yupResolver(securitySettingsSchema),
    values: settings?.security,
  });

  const onSubmit = async (formData: SecuritySettings) => {
    try {
      await updateSecurity({
        ...formData,
        sessionTimeoutMinutes: Number(formData.sessionTimeoutMinutes),
        maxLoginAttempts: Number(formData.maxLoginAttempts),
        passwordExpiryDays: Number(formData.passwordExpiryDays),
      });
      toast.success("Security settings updated successfully!");
    } catch (err: unknown) {
      toast.error(getSupabaseErrorMessage(err, "Failed to update security settings"));
    }
  };

  return (
    <SettingsPanelShell
      title="Security"
      description="Manage authentication rules, session limits and account protection."
      isLoading={isLoading}
      isSaving={isSavingSecurity}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="grid gap-6 md:grid-cols-3">
        {securityNumberFields.map((field) => (
          <div key={field.name}>
            <label className="mb-3 block text-[14px] font-semibold text-[#344054]">
              {field.label}
            </label>
            <input
              type="number"
              {...register(field.name, { valueAsNumber: true })}
              placeholder={field.placeholder}
              className="h-[54px] w-full rounded-[8px] border border-[#D0D5DD] bg-white px-4 text-[15px] text-[#344054] outline-none transition focus:border-[#173124]"
            />
            {errors[field.name] && (
              <p className="mt-2 text-sm text-red-500">
                {errors[field.name]?.message as string}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {securityToggleFields.map((field) => (
          <Controller
            key={field.name}
            control={control}
            name={field.name}
            render={({ field: controllerField }) => (
              <SettingsToggleRow
                label={field.label}
                description={field.description}
                checked={Boolean(controllerField.value)}
                onChange={controllerField.onChange}
              />
            )}
          />
        ))}
      </div>
    </SettingsPanelShell>
  );
}
