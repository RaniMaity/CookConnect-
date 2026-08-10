"use client";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "sonner";

import SettingsPanelShell from "@/components/admin/settings/SettingsPanelShell";
import SettingsToggleRow from "@/components/admin/settings/SettingsToggleRow";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import { notificationToggleFields } from "@/services/json/input-fields/settings.input";
import { notificationSettingsSchema } from "@/services/validation/settings.validation";
import { getSupabaseErrorMessage } from "@/lib/error-message";
import type { NotificationSettings } from "@/types/interface/admin/platformSettings.interface";

export default function NotificationsSettings() {
  const { settings, isLoading, updateNotifications, isSavingNotifications } =
    usePlatformSettings();

  const { control, handleSubmit } = useForm<NotificationSettings>({
    resolver: yupResolver(notificationSettingsSchema),
    values: settings?.notifications,
  });

  const onSubmit = async (formData: NotificationSettings) => {
    try {
      await updateNotifications(formData);
      toast.success("Notification settings updated successfully!");
    } catch (err: unknown) {
      toast.error(getSupabaseErrorMessage(err, "Failed to update notifications"));
    }
  };

  return (
    <SettingsPanelShell
      title="Notifications"
      description="Manage email alerts, push notifications and admin alerts."
      isLoading={isLoading}
      isSaving={isSavingNotifications}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="space-y-4">
        {notificationToggleFields.map((field) => (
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
