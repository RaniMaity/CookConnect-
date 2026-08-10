"use client";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";

import SettingsPanelShell from "@/components/admin/settings/SettingsPanelShell";
import SettingsToggleRow from "@/components/admin/settings/SettingsToggleRow";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import {
  defaultRoleOptions,
  permissionsToggleFields,
} from "@/services/json/input-fields/settings.input";
import { permissionsSettingsSchema } from "@/services/validation/settings.validation";
import { getSupabaseErrorMessage } from "@/lib/error-message";
import type { PermissionsSettings } from "@/types/interface/admin/platformSettings.interface";

export default function UserPermissionsSettings() {
  const { settings, isLoading, updatePermissions, isSavingPermissions } =
    usePlatformSettings();

  const { control, handleSubmit } = useForm<PermissionsSettings>({
    resolver: yupResolver(permissionsSettingsSchema),
    values: settings?.permissions,
  });

  const onSubmit = async (formData: PermissionsSettings) => {
    try {
      await updatePermissions(formData);
      toast.success("User permissions updated successfully!");
    } catch (err: unknown) {
      toast.error(getSupabaseErrorMessage(err, "Failed to update permissions"));
    }
  };

  return (
    <SettingsPanelShell
      title="User Permissions"
      description="Control roles, access levels and what users can do on the platform."
      isLoading={isLoading}
      isSaving={isSavingPermissions}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="mb-8 max-w-xl">
        <label className="mb-3 block text-[14px] font-semibold text-[#344054]">
          Default Role for New Users
        </label>
        <Controller
          control={control}
          name="defaultUserRole"
          render={({ field }) => (
            <select
              {...field}
              className="h-[54px] w-full rounded-[8px] border border-[#D0D5DD] bg-white px-4 text-[15px] text-[#344054] outline-none transition focus:border-[#173124] cursor-pointer"
            >
              {defaultRoleOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
        />
      </div>

      <div className="space-y-4">
        {permissionsToggleFields.map((field) => (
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
