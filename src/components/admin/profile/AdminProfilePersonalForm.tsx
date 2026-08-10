"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Check, Edit3, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { adminCardClass } from "@/components/admin/common/AdminShell";
import DynamicInput from "@/components/common/DynamicInput";
import { Button } from "@/components/ui/button";
import { useAdminProfile } from "@/hooks/useAdminProfile";
import { adminProfileInputFields } from "@/services/json/input-fields/adminProfile.input";
import { adminProfileSchema } from "@/services/validation/adminProfile.validation";
import type { AdminProfileFormValues } from "@/types/interface/admin/adminProfile.interface";

const viewFields = [
  { key: "name", label: "Full Name" },
  { key: "email", label: "Email" },
  { key: "location", label: "Location" },
  { key: "bio", label: "Bio" },
] as const;

export default function AdminProfilePersonalForm() {
  const [isEditing, setIsEditing] = useState(false);
  const { profile, isLoading, userId, updateProfile, isSavingProfile } =
    useAdminProfile();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AdminProfileFormValues>({
    resolver: yupResolver(adminProfileSchema),
    defaultValues: {
      name: "",
      email: "",
      bio: "",
      location: "",
    },
    values: profile
      ? {
          name: profile.name || "",
          email: profile.email || "",
          bio: profile.bio || "",
          location: profile.location || "",
        }
      : undefined,
  });

  const onSubmit = async (formData: AdminProfileFormValues) => {
    if (!userId) return;

    try {
      await updateProfile({
        userId,
        name: formData.name.trim(),
        email: formData.email.trim(),
        bio: formData.bio.trim(),
        location: formData.location.trim(),
      });

      setIsEditing(false);
      toast.success("Profile updated successfully.");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update profile";
      toast.error(message);
    }
  };

  const handleEdit = () => {
    if (!profile) return;

    reset({
      name: profile.name || "",
      email: profile.email || "",
      bio: profile.bio || "",
      location: profile.location || "",
    });
    setIsEditing(true);
  };

  if (isLoading) {
    return (
      <section className={`flex h-56 items-center justify-center ${adminCardClass}`}>
        <Loader2 className="animate-spin text-primary" size={22} />
      </section>
    );
  }

  if (!profile) {
    return (
      <section className="rounded-[28px] border border-red-200 bg-red-50 p-6 text-center text-red-600">
        Failed to load profile data.
      </section>
    );
  }

  return (
    <section className={`${adminCardClass} p-6`}>
      <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-5">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Update your name, email, location and bio.
          </p>
        </div>

        {!isEditing && (
          <Button
            type="button"
            variant="outline"
            onClick={handleEdit}
            className="rounded-xl border-primary text-primary hover:bg-primary/5 cursor-pointer"
          >
            <Edit3 size={15} className="mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      {!isEditing ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {viewFields.map((field) => (
            <div
              key={field.key}
              className={`rounded-2xl border border-border bg-muted/30 px-4 py-4 ${
                field.key === "bio" ? "md:col-span-2" : ""
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {field.label}
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">
                {profile[field.key]?.trim()
                  ? profile[field.key]
                  : field.key === "bio" || field.key === "location"
                    ? "Not added yet"
                    : "—"}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {adminProfileInputFields
              .filter((field) => !field.isTextarea)
              .map((field) => (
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

          {adminProfileInputFields
            .filter((field) => field.isTextarea)
            .map((field) => (
              <DynamicInput
                key={field.name}
                label={`${field.label} (optional)`}
                name={field.name}
                placeholder={field.placeholder}
                register={register}
                error={errors[field.name]?.message}
                isTextarea
                rows={field.rows}
              />
            ))}

          <div className="border-t border-border/70 pt-5">
            <Button type="submit" className="rounded-xl cursor-pointer" disabled={isSavingProfile}>
              {isSavingProfile ? (
                <>
                  <Loader2 size={16} className="animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Check size={16} className="mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}
