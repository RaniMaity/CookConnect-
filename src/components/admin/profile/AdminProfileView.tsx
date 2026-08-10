"use client";

import { useState } from "react";

import AdminProfileCard from "./AdminProfileCard";
import AdminProfilePersonalForm from "./AdminProfilePersonalForm";
import AdminProfilePasswordForm from "./AdminProfilePasswordForm";
import AdminProfileAccountInfo from "./AdminProfileAccountInfo";
import AdminProfileAvatarModal from "./AdminProfileAvatarModal";

export default function AdminProfileView() {
  const [isAvatarOpen, setIsAvatarOpen] = useState(false);

  return (
    <>
      <div className="mb-8">
        <h1 className="text-[34px] font-bold tracking-tight text-foreground">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage your admin account, personal details and security settings.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <AdminProfileCard onEditImage={() => setIsAvatarOpen(true)} />

        <div className="space-y-6">
          <AdminProfilePersonalForm />
          <AdminProfilePasswordForm />
          <AdminProfileAccountInfo />
        </div>
      </div>

      <AdminProfileAvatarModal open={isAvatarOpen} onOpenChange={setIsAvatarOpen} />
    </>
  );
}
