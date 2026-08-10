"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Bell,
  KeyRound,
  Loader2,
  LogOut,
  Monitor,
  Moon,
  Palette,
  Salad,
  Sun,
  UserRound,
} from "lucide-react";

import DynamicInput from "@/components/common/DynamicInput";
import SettingsToggleRow from "@/components/admin/settings/SettingsToggleRow";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuthStore } from "@/store/useAuthStore";
import { useUserSettingsStore } from "@/store/useUserSettingsStore";
import { useExploreStore } from "@/store/useExploreStore";
import { useUserSettings } from "@/hooks/useUserSettings";
import { DIET_FILTER_OPTIONS } from "@/services/explore.service";
import { adminPasswordSchema } from "@/services/validation/adminProfile.validation";
import type { AdminPasswordFormValues } from "@/types/interface/admin/adminProfile.interface";

const passwordFields = [
  {
    name: "newPassword" as const,
    label: "New Password",
    type: "password",
    placeholder: "Enter new password",
  },
  {
    name: "confirmPassword" as const,
    label: "Confirm Password",
    type: "password",
    placeholder: "Confirm new password",
  },
];

const notificationOptions = [
  {
    key: "recipeLikes" as const,
    label: "Recipe Likes",
    description: "Get notified when someone likes your recipe.",
  },
  {
    key: "recipeComments" as const,
    label: "Recipe Comments",
    description: "Get notified when someone comments on your recipe.",
  },
  {
    key: "recipeSaved" as const,
    label: "Recipe Saved",
    description: "Get notified when someone bookmarks your recipe.",
  },
];

export default function UserSettingsContent() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const { user, logout, isLoading: isLoggingOut } = useAuthStore();
  const { updatePassword, isUpdatingPassword } = useUserSettings();

  const defaultDiet = useUserSettingsStore((state) => state.defaultDiet);
  const notifications = useUserSettingsStore((state) => state.notifications);
  const setDefaultDiet = useUserSettingsStore((state) => state.setDefaultDiet);
  const setNotification = useUserSettingsStore((state) => state.setNotification);
  const setFilter = useExploreStore((state) => state.setFilter);

  const [localDiet, setLocalDiet] = useState(defaultDiet);
  const [localNotifications, setLocalNotifications] = useState(notifications);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    setLocalDiet(defaultDiet);
    setLocalNotifications(notifications);
  }, [defaultDiet, notifications]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AdminPasswordFormValues>({
    resolver: yupResolver(adminPasswordSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  const onPasswordSubmit = async (formData: AdminPasswordFormValues) => {
    try {
      await updatePassword(formData.newPassword);
      reset();
      toast.success("Password updated successfully.");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update password";
      toast.error(message);
    }
  };

  const handleSavePreferences = () => {
    setDefaultDiet(localDiet);
    setFilter("diet", localDiet);
    toast.success("Cooking preferences saved.");
  };

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      toast.success("Logged out successfully.");
      router.push("/");
    } else {
      toast.error(result.message || "Failed to logout");
    }
  };

  const themeOptions = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ] as const;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Settings</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage your account security, appearance, notifications, and cooking preferences.
        </p>
      </div>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3 border-b border-border pb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173124]/10 text-[#173124] dark:text-[#C76D1F]">
            <UserRound size={18} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Account</h2>
            <p className="text-sm text-muted-foreground">Your login details from CookConnect session.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-muted/40 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</p>
            <p className="mt-1 text-sm font-medium text-foreground">{user?.email || "—"}</p>
          </div>
          <div className="rounded-2xl bg-muted/40 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role</p>
            <p className="mt-1 text-sm font-medium text-foreground">{user?.role || "USER"}</p>
          </div>
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Profile photo, name, and bio can be updated from{" "}
          <button
            type="button"
            onClick={() => router.push("/profile")}
            className="font-semibold text-[#C76D1F] hover:underline"
          >
            My Profile
          </button>
          .
        </p>
      </section>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3 border-b border-border pb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C76D1F]/10 text-[#C76D1F]">
            <KeyRound size={18} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Security</h2>
            <p className="text-sm text-muted-foreground">Update your password using Supabase auth.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onPasswordSubmit)} className="mt-6 max-w-xl space-y-4" autoComplete="off">
          {passwordFields.map((field) => (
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

          <Button type="submit" className="rounded-xl" disabled={isUpdatingPassword}>
            {isUpdatingPassword ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <KeyRound className="mr-2 size-4" />
                Update Password
              </>
            )}
          </Button>
        </form>
      </section>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3 border-b border-border pb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173124]/10 text-[#173124] dark:text-[#C76D1F]">
            <Palette size={18} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Appearance</h2>
            <p className="text-sm text-muted-foreground">Choose how CookConnect looks for you.</p>
          </div>
        </div>

        {mounted && (
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isActive = theme === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setTheme(option.value)}
                  className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-4 text-sm font-semibold transition ${
                    isActive
                      ? "border-[#C76D1F] bg-[#C76D1F]/10 text-[#C76D1F]"
                      : "border-border bg-muted/30 text-foreground hover:bg-muted/60"
                  }`}
                >
                  <Icon size={16} />
                  {option.label}
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173124]/10 text-[#173124] dark:text-[#C76D1F]">
              <Bell size={18} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Notifications</h2>
              <p className="text-sm text-muted-foreground">Saved locally for your account on this device.</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {notificationOptions.map((item) => (
            <SettingsToggleRow
              key={item.key}
              label={item.label}
              description={item.description}
              checked={localNotifications[item.key]}
              onChange={(checked) => {
                setNotification(item.key, checked);
                setLocalNotifications((prev) => ({ ...prev, [item.key]: checked }));
              }}
            />
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3 border-b border-border pb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C76D1F]/10 text-[#C76D1F]">
            <Salad size={18} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Cooking Preferences</h2>
            <p className="text-sm text-muted-foreground">Default diet filter applied on Explore.</p>
          </div>
        </div>

        <div className="mt-6 max-w-sm space-y-2">
          <Label>Default Diet</Label>
          <Select value={localDiet} onValueChange={(val) => setLocalDiet(val || localDiet)}>
            <SelectTrigger className="h-11 rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DIET_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleSavePreferences} className="mt-6 rounded-xl bg-[#173124] hover:bg-[#234837]">
          Save Preferences
        </Button>
      </section>

      <section className="rounded-3xl border border-rose-200 bg-rose-50/50 p-6 dark:border-rose-900/40 dark:bg-rose-950/20 sm:p-8">
        <h2 className="text-lg font-bold text-foreground">Session</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign out from this device. Your cookie session and token will be cleared.
        </p>
        <Button
          variant="outline"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="mt-5 rounded-xl border-rose-300 text-rose-600 hover:bg-rose-100 dark:border-rose-800 dark:text-rose-400"
        >
          {isLoggingOut ? (
            <Loader2 className="mr-2 size-4 animate-spin" />
          ) : (
            <LogOut className="mr-2 size-4" />
          )}
          Logout
        </Button>
      </section>
    </div>
  );
}
