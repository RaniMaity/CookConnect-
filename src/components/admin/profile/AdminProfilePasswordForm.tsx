"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { KeyRound, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { adminCardClass } from "@/components/admin/common/AdminShell";
import DynamicInput from "@/components/common/DynamicInput";
import { Button } from "@/components/ui/button";
import { useAdminProfile } from "@/hooks/useAdminProfile";
import { adminPasswordInputFields } from "@/services/json/input-fields/adminProfile.input";
import { adminPasswordSchema } from "@/services/validation/adminProfile.validation";
import type { AdminPasswordFormValues } from "@/types/interface/admin/adminProfile.interface";

export default function AdminProfilePasswordForm() {
  const { updatePassword, isUpdatingPassword } = useAdminProfile();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AdminPasswordFormValues>({
    resolver: yupResolver(adminPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (formData: AdminPasswordFormValues) => {
    try {
      await updatePassword({ newPassword: formData.newPassword });
      reset();
      toast.success("Password updated successfully.");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update password";
      toast.error(message);
    }
  };

  return (
    <section className={`${adminCardClass} p-6`}>
      <div className="border-b border-border/70 pb-5">
        <h3 className="text-lg font-semibold text-foreground">Security</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Set a new password for your admin account.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" autoComplete="off">
        {adminPasswordInputFields.map((field) => (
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

        <Button type="submit" className="rounded-xl cursor-pointer" disabled={isUpdatingPassword}>
          {isUpdatingPassword ? (
            <>
              <Loader2 size={16} className="animate-spin mr-2" />
              Updating...
            </>
          ) : (
            <>
              <KeyRound size={16} className="mr-2" />
              Update Password
            </>
          )}
        </Button>
      </form>
    </section>
  );
}
