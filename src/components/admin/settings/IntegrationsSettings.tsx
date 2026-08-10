"use client";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";

import DynamicInput from "@/components/common/DynamicInput";
import SettingsPanelShell from "@/components/admin/settings/SettingsPanelShell";
import SettingsToggleRow from "@/components/admin/settings/SettingsToggleRow";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import {
  integrationInputFields,
  integrationToggleFields,
} from "@/services/json/input-fields/settings.input";
import { integrationSettingsSchema } from "@/services/validation/settings.validation";
import { getSupabaseErrorMessage } from "@/lib/error-message";
import type { IntegrationSettings } from "@/types/interface/admin/platformSettings.interface";

export default function IntegrationsSettings() {
  const { settings, isLoading, updateIntegrations, isSavingIntegrations } =
    usePlatformSettings();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IntegrationSettings>({
    resolver: yupResolver(integrationSettingsSchema),
    values: settings?.integrations,
  });

  const onSubmit = async (formData: IntegrationSettings) => {
    try {
      await updateIntegrations({
        ...formData,
        webhookUrl: formData.webhookUrl.trim(),
        apiKey: formData.apiKey.trim(),
      });
      toast.success("Integration settings updated successfully!");
    } catch (err: unknown) {
      toast.error(getSupabaseErrorMessage(err, "Failed to update integrations"));
    }
  };

  return (
    <SettingsPanelShell
      title="API & Integrations"
      description="Configure webhooks, API access and external service connections."
      isLoading={isLoading}
      isSaving={isSavingIntegrations}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="grid gap-6 md:grid-cols-2">
        {integrationInputFields.map((field) => (
          <DynamicInput
            key={field.name}
            label={field.label}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            register={register}
            error={errors[field.name]?.message}
          />
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {integrationToggleFields.map((field) => (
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
