"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Camera, Loader2, ShieldCheck, User as UserIcon } from "lucide-react";

import { adminCardClass } from "@/components/admin/common/AdminShell";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/useAuthStore";
import { useAdminProfile } from "@/hooks/useAdminProfile";

interface AdminProfileCardProps {
  onEditImage: () => void;
}

export default function AdminProfileCard({ onEditImage }: AdminProfileCardProps) {
  const authProfilePic = useAuthStore((state) => state.user?.profilePic);
  const authName = useAuthStore((state) => state.user?.name);
  const authEmail = useAuthStore((state) => state.user?.email);
  const authRole = useAuthStore((state) => state.user?.role);

  const { profile, isLoading } = useAdminProfile();
  const [imageError, setImageError] = useState(false);

  const avatarSrc = authProfilePic?.trim() || profile?.profilePic?.trim() || "";

  useEffect(() => {
    setImageError(false);
  }, [avatarSrc]);

  if (isLoading) {
    return (
      <section className={`flex h-full min-h-[360px] items-center justify-center ${adminCardClass}`}>
        <Loader2 className="animate-spin text-primary" size={24} />
      </section>
    );
  }

  const showAvatar = avatarSrc && !imageError;

  return (
    <section className={`${adminCardClass} p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        Profile
      </p>

      <div className="mt-6 flex flex-col items-center text-center">
        <div className="relative">
          <div className="relative h-32 w-32 overflow-hidden rounded-3xl border-2 border-border bg-muted">
            {showAvatar ? (
              <Image
                key={avatarSrc}
                src={avatarSrc}
                alt={profile?.name || "Admin"}
                fill
                className="object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary">
                <UserIcon size={40} />
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onEditImage}
            className="absolute -bottom-1 -right-1 rounded-full bg-primary p-2 text-primary-foreground shadow-md transition hover:opacity-90 cursor-pointer"
            title="Edit Image"
          >
            <Camera size={14} />
          </button>
        </div>

        <h2 className="mt-5 text-xl font-bold text-foreground">
          {profile?.name || authName || "Admin User"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{profile?.email || authEmail}</p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-foreground">
          <ShieldCheck size={14} />
          {profile?.role || authRole || "ADMIN"}
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={onEditImage}
          className="mt-6 w-full rounded-xl border-primary text-primary hover:bg-primary/5 cursor-pointer"
        >
          Edit Image
        </Button>
      </div>
    </section>
  );
}
