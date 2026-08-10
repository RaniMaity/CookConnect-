"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SettingsPanelShellProps {
  title: string;
  description: string;
  isSaving?: boolean;
  isLoading?: boolean;
  onSubmit: () => void;
  children: React.ReactNode;
}

export default function SettingsPanelShell({
  title,
  description,
  isSaving = false,
  isLoading = false,
  onSubmit,
  children,
}: SettingsPanelShellProps) {
  if (isLoading) {
    return (
      <section className="flex h-96 items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={24} />
      </section>
    );
  }

  return (
    <section>
      <div className="flex items-start justify-between border-b border-border px-4 py-8 md:px-10">
        <div>
          <h2 className="text-3xl font-bold leading-none text-foreground">{title}</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
        </div>

        <Button onClick={onSubmit} disabled={isSaving} className="h-[52px] rounded-xl px-8">
          {isSaving ? <Loader2 className="animate-spin" size={20} /> : "Save Changes"}
        </Button>
      </div>

      <div className="px-4 py-9 md:px-10">{children}</div>
    </section>
  );
}
