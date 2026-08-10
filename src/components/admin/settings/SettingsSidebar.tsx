"use client";

import { Settings2, Users, Bell, PlugZap, ShieldCheck } from "lucide-react";
import { settingsTabs } from "@/services/json/settinginput";
import { cn } from "@/lib/utils";
import { useAdminSettingsStore } from "@/store/admin/useAdminSettingsStore";

const icons = [Settings2, Users, Bell, PlugZap, ShieldCheck];

export default function SettingsSidebar() {
  const { activeTab, setActiveTab } = useAdminSettingsStore();

  return (
    <aside className="w-full">
      {settingsTabs.map((item, index) => {
        const Icon = icons[index] || Settings2;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "flex w-full items-start gap-4 border-b border-border px-4 py-6 text-left transition-all duration-200 cursor-pointer md:px-6",
              isActive ? "bg-muted/60" : "hover:bg-accent/40"
            )}
          >
            <div
              className={cn(
                "mt-[2px] flex h-10 w-10 items-center justify-center rounded-xl",
                isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
              )}
            >
              <Icon size={19} />
            </div>

            <div>
              <h3 className={cn("text-base font-semibold", isActive ? "text-foreground" : "text-foreground/80")}>
                {item.title}
              </h3>
              <p className="mt-1 text-[13px] leading-5 text-muted-foreground">{item.subtitle}</p>
            </div>
          </button>
        );
      })}
    </aside>
  );
}
