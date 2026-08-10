"use client";

import { format } from "date-fns";
import { Loader2 } from "lucide-react";

import { adminCardClass } from "@/components/admin/common/AdminShell";
import { useAdminProfile } from "@/hooks/useAdminProfile";

const formatDate = (value?: string | null) => {
  if (!value) return "N/A";
  return format(new Date(value), "dd MMM yyyy, hh:mm a");
};

export default function AdminProfileAccountInfo() {
  const { profile, isLoading } = useAdminProfile();

  if (isLoading) {
    return (
      <section className={`flex h-40 items-center justify-center ${adminCardClass}`}>
        <Loader2 className="animate-spin text-primary" size={22} />
      </section>
    );
  }

  const items = [
    { label: "Role", value: profile?.role || "ADMIN" },
    { label: "Joined Date", value: formatDate(profile?.created_at) },
    { label: "Last Updated", value: formatDate(profile?.updated_at) },
  ];

  return (
    <section className={`${adminCardClass} p-6`}>
      <div className="border-b border-border/70 pb-5">
        <h3 className="text-lg font-semibold text-foreground">Account Information</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Read-only account details from your profile record.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="rounded-2xl border border-border bg-muted/30 px-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {item.label}
            </p>
            <p className="mt-2 text-sm font-medium text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
