"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const adminCardClass =
  "rounded-2xl border border-border/70 bg-card shadow-sm";

export function AdminPage({
  children,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <main className={cn("min-h-screen bg-background p-6 md:p-8", className)}>
      <div className={cn("mx-auto max-w-[1600px] space-y-8", containerClassName)}>
        {children}
      </div>
    </main>
  );
}

export function AdminLoading() {
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <Loader2 className="animate-spin text-primary" size={40} />
    </div>
  );
}

export function AdminPageHeader({
  title,
  description,
  badge,
  actions,
}: {
  title: string;
  description?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        {badge}
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {actions}
    </div>
  );
}
