"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import {
  ArrowLeft,
  Bookmark,
  FolderOpen,
  MapPin,
  Mail,
  ShieldCheck,
  ShieldX,
  ChefHat,
  Ban,
} from "lucide-react";

import { AdminPage } from "@/components/admin/common/AdminShell";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminUserDetails, useBlockUser } from "@/hooks/useAdminUsers";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const statusStyles = {
  active:
    "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
  blocked:
    "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20",
};

const cardClass = "rounded-2xl border border-border/70 bg-card shadow-sm";
const sectionClass = "rounded-3xl border border-border/70 bg-card shadow-sm";

export default function UserProfileView() {
  const params = useParams<{ id: string }>();
  const userId = typeof params?.id === "string" ? params.id : "";

  const { data, isLoading, isError, error, refetch } = useAdminUserDetails(userId);
  const blockMutation = useBlockUser();

  const handleBlockToggle = () => {
    if (!data?.profile) return;

    if (data.profile.role === "ADMIN") {
      toast.error("Security restriction: You cannot block another administrator.");
      return;
    }

    const nextBlockState = !data.profile.is_blocked;
    blockMutation.mutate(
      {
        userId: data.profile.id,
        isBlocked: nextBlockState,
      },
      {
        onSuccess: () => {
          toast.success(
            nextBlockState ? "User blocked successfully" : "User unblocked successfully"
          );
          refetch();
        },
        onError: (err: unknown) => {
          const message =
            err instanceof Error
              ? err.message
              : "Failed to update user block status";
          toast.error(message);
        },
      }
    );
  };

  if (isLoading) {
    return (
      <AdminPage containerClassName="max-w-[1400px] space-y-6">
        <Skeleton className="h-10 w-36 rounded-xl" />
        <div className={`${sectionClass} p-6`}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <Skeleton className="h-28 w-28 rounded-3xl" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-8 w-52 rounded-xl" />
              <Skeleton className="h-4 w-72 rounded-xl" />
              <Skeleton className="h-4 w-48 rounded-xl" />
              <Skeleton className="h-16 w-full rounded-2xl" />
            </div>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Skeleton key={idx} className="h-28 rounded-2xl" />
          ))}
        </div>
      </AdminPage>
    );
  }

  if (isError || !data) {
    return (
      <AdminPage containerClassName="max-w-[1400px]">
        <div className={`${sectionClass} p-10 text-center`}>
          <p className="text-lg font-semibold text-foreground">Failed to load user profile</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {error instanceof Error ? error.message : "Something went wrong."}
          </p>
          <Button onClick={() => refetch()} className="mt-5 rounded-xl">
            Try Again
          </Button>
        </div>
      </AdminPage>
    );
  }

  const { profile, recipeCount, savedRecipeCount, collectionCount, recentRecipes } = data;
  const isBlocked = profile.is_blocked;

  return (
    <AdminPage containerClassName="max-w-[1400px] space-y-6">
      <Link
        href="/admin/users"
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition hover:bg-accent"
      >
        <ArrowLeft size={16} />
        Back to Users
      </Link>

      <section className={`${sectionClass} p-6`}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="relative h-28 w-28 overflow-hidden rounded-3xl border border-border bg-muted">
              <Image
                src={profile.profilePic?.trim() ? profile.profilePic : "/users/avatar-placeholder.svg"}
                alt={profile.name || "User"}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-[28px] font-bold tracking-tight text-foreground">
                  {profile.name || "Unnamed User"}
                </h1>

                <span
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold",
                    isBlocked ? statusStyles.blocked : statusStyles.active
                  )}
                >
                  {isBlocked ? <ShieldX size={14} /> : <ShieldCheck size={14} />}
                  {isBlocked ? "Blocked" : "Active"}
                </span>

                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {profile.role}
                </span>
              </div>

              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Mail size={15} />
                  {profile.email}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={15} />
                  {profile.location?.trim() ? profile.location : "Location not added"}
                </p>
                <p>
                  Joined{" "}
                  <span className="font-medium text-foreground">
                    {profile.created_at
                      ? format(new Date(profile.created_at), "dd MMM yyyy")
                      : "N/A"}
                  </span>
                </p>
              </div>

              <div className="max-w-2xl rounded-2xl bg-muted/40 p-4 dark:bg-muted/30">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  Bio
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground/80">
                  {profile.bio?.trim()
                    ? profile.bio
                    : "No bio added yet for this user."}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={blockMutation.isPending || profile.role === "ADMIN"}
              onClick={handleBlockToggle}
              className={cn(
                "cursor-pointer rounded-xl",
                isBlocked
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:bg-emerald-500/20"
                  : "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20"
              )}
            >
              <Ban size={16} />
              {isBlocked ? "Unblock User" : "Block User"}
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className={`${cardClass} p-5`}>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Total Recipes
          </p>
          <p className="mt-3 text-3xl font-bold text-foreground">{recipeCount}</p>
          <p className="mt-1 text-sm text-muted-foreground">User created recipes</p>
        </div>

        <div className={`${cardClass} p-5`}>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Saved Recipes
          </p>
          <p className="mt-3 text-3xl font-bold text-foreground">{savedRecipeCount}</p>
          <p className="mt-1 text-sm text-muted-foreground">Bookmarked items</p>
        </div>

        <div className={`${cardClass} p-5`}>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Collections
          </p>
          <p className="mt-3 text-3xl font-bold text-foreground">{collectionCount}</p>
          <p className="mt-1 text-sm text-muted-foreground">Saved collections</p>
        </div>
      </section>

      <section className={sectionClass}>
        <div className="border-b border-border/70 px-6 py-5">
          <h2 className="text-[20px] font-semibold text-foreground">Recent Recipes</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Latest recipes posted by this user.
          </p>
        </div>

        {recentRecipes.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <ChefHat className="mx-auto mb-3 text-muted-foreground" size={28} />
            <p className="text-sm font-medium text-foreground">No recipes found</p>
            <p className="mt-1 text-sm text-muted-foreground">
              This user has not posted any recipe yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 p-6 md:grid-cols-2 xl:grid-cols-4">
            {recentRecipes.map((recipe) => {
              const isPublished = recipe.publishing_status === "published";

              return (
                <Link
                  key={recipe.id}
                  href={`/recipe/${recipe.id}`}
                  className="overflow-hidden rounded-2xl border border-border/70 bg-card transition hover:bg-accent/40 hover:shadow-md"
                >
                  <div className="relative h-40 w-full bg-muted">
                    <Image
                      src={recipe.image_url || "/images/recipe-placeholder.svg"}
                      alt={recipe.title || "Recipe"}
                      fill
                      sizes="(max-width: 1200px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="line-clamp-2 text-sm font-semibold leading-6 text-foreground">
                        {recipe.title || "Untitled Recipe"}
                      </h3>

                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide",
                          isPublished
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                        )}
                      >
                        {isPublished ? "Published" : "Draft"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Bookmark size={13} />
                        Recipe Post
                      </span>
                      <span>
                        {recipe.created_at
                          ? format(new Date(recipe.created_at), "dd MMM yyyy")
                          : "N/A"}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className={`${cardClass} p-5`}>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Admin Note
          </p>
          <p className="mt-3 text-sm leading-6 text-foreground/80">
            Admin can review user profile information, recipe contribution and
            saved activity from here. Block or unblock access directly from this page.
          </p>
        </div>

        <div className={`${cardClass} p-5`}>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Access Status
          </p>
          <div className="mt-3 flex items-center gap-3 text-sm text-foreground/80">
            {isBlocked ? (
              <>
                <ShieldX className="text-rose-600 dark:text-rose-400" size={18} />
                User is currently blocked from normal access.
              </>
            ) : (
              <>
                <FolderOpen className="text-emerald-600 dark:text-emerald-400" size={18} />
                User is currently active on the platform.
              </>
            )}
          </div>
        </div>
      </section>
    </AdminPage>
  );
}
