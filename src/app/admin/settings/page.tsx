"use client";

import SettingsSidebar from "@/components/admin/settings/SettingsSidebar";
import GeneralSettings from "@/components/admin/settings/GeneralSettings";
import UserPermissionsSettings from "@/components/admin/settings/UserPermissionsSettings";
import NotificationsSettings from "@/components/admin/settings/NotificationsSettings";
import IntegrationsSettings from "@/components/admin/settings/IntegrationsSettings";
import SecuritySettings from "@/components/admin/settings/SecuritySettings";
import { useAdminSettingsStore } from "@/store/admin/useAdminSettingsStore";
import { adminCardClass } from "@/components/admin/common/AdminShell";

const settingsPanels = {
  general: GeneralSettings,
  permissions: UserPermissionsSettings,
  notifications: NotificationsSettings,
  integrations: IntegrationsSettings,
  security: SecuritySettings,
} as const;

export default function SettingsPage() {
  const { activeTab } = useAdminSettingsStore();
  const ActivePanel = settingsPanels[activeTab as keyof typeof settingsPanels] || GeneralSettings;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className={`${adminCardClass} flex gap-6 p-6`}>
        <aside className="w-64 shrink-0 border-r border-border pr-6">
          <SettingsSidebar />
        </aside>

        <main className="flex-1">
          <ActivePanel />
        </main>
      </div>
    </div>
  );
}
