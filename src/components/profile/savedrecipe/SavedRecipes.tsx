"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BookmarkCheck,
  BookmarkX,
  Star,
  Clock3,
  ChefHat,
  Heart,
  Bookmark,
  Share2,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSavedRecipes } from "@/hooks/useProfileQueries";
import { useAuthStore } from "@/store/useAuthStore";
import type { SavedRecipe } from "@/services/profile.service";
import { toast } from "sonner"; // 🟢 Sonner toast for professional feedback

export default function SavedRecipes() {
  const { user } = useAuthStore();
  const userId = user?.auth_user_id || user?.id || "";

  const {
    data: savedData,
    isLoading,
    isError,
    error,
    refetch,
    removeSavedAsync,
    isRemovingSaved,
  } = useSavedRecipes(userId);
  const saved = (savedData ?? []) as SavedRecipe[];

  if (!userId) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-sm font-semibold text-foreground">
          Please login to view your saved recipes
        </p>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/login">
            <Button className="rounded-xl">Login</Button>
          </Link>
          <Link href="/explore">
            <Button variant="outline" className="rounded-xl">
              Explore Recipes
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // 📤 Share Function using Native Share API or Clipboard Fallback
  const handleShare = async (recipeId: string, title: string) => {
    const url = `${window.location.origin}/recipe/${recipeId}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title,
          text: `Check out this recipe on CookConnect!`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Recipe link copied!");
      }
    } catch (error) {
      console.error("Share error:", error);
    }
  };

  // 🔖 Unsave Handler with Toast Notification
  const handleUnsave = async (recipeId: string) => {
    if (!userId) {
      toast.error("Please login first.");
      return;
    }

    try {
      await removeSavedAsync({ userId, recipeId });
      toast.success("Recipe removed from Saved Recipes");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to remove recipe";
      toast.error(message);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40 rounded-xl" />
          <Skeleton className="h-4 w-72 rounded-xl" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="overflow-hidden rounded-2xl border border-border bg-card">
              <Skeleton className="h-[220px] w-full rounded-none" />
              <div className="space-y-3 p-4">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="grid grid-cols-2 gap-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </div>
                <Skeleton className="h-9 w-full rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Saved Recipes</h2>
        <p className="text-sm text-muted-foreground">
          Quick access to all your bookmarked recipes.
        </p>
      </div>

      {isError ? (
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <p className="text-sm font-semibold text-foreground">
            Failed to load saved recipes
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {error instanceof Error ? error.message : "Something went wrong."}
          </p>
          <Button onClick={() => refetch()} className="mt-4 rounded-xl">
            Retry
          </Button>
        </div>
      ) : saved.length === 0 ? (
        <div className="my-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 p-12 text-center">
          <Bookmark size={38} className="text-muted-foreground mb-3" />
          <h3 className="text-lg font-bold">No Saved Recipes</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Save recipes to find them quickly later.
          </p>
          <Link href="/explore" className="mt-4">
            <Button className="rounded-xl">Explore Recipes</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {saved.map((recipe) => {
            const creatorName = recipe.users?.name || recipe.users?.email || "—";
            const cookTime = Number(recipe.cook_time_min ?? recipe.cook_time ?? 0);
            const ratingValue =
              recipe.rating !== null && recipe.rating !== undefined
                ? Number(recipe.rating).toFixed(1)
                : "—";
            const likesCount = Number(recipe.likes_count ?? 0);
            const savesCount = Number(recipe.saves_count ?? 0);

            return (
              <Link
                key={recipe.id}
                href={`/recipe/${recipe.id}`}
                className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-xl"
              >
                <article>
                  <div className="relative h-[220px] w-full overflow-hidden bg-muted">
                    <Image
                      src={recipe.image_url || "/images/recipe-placeholder.svg"}
                      alt={recipe.title || "Recipe"}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute right-3 top-3 z-10 flex gap-2">
                      <div className="flex h-9 items-center gap-1.5 rounded-full bg-background/90 px-3 shadow backdrop-blur">
                        <Bookmark
                          size={16}
                          className="fill-amber-500 text-amber-500"
                        />
                        <span className="text-xs font-bold text-foreground">
                          {savesCount}
                        </span>
                      </div>

                      <div className="flex h-9 items-center gap-1.5 rounded-full bg-background/90 px-3 shadow backdrop-blur">
                        <Heart size={16} className="text-muted-foreground" />
                        <span className="text-xs font-bold text-foreground">
                          {likesCount}
                        </span>
                      </div>
                    </div>

                    <div className="absolute left-3 top-3 z-10 rounded-full bg-background/90 px-3 py-1 shadow backdrop-blur">
                      <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                        <BookmarkCheck className="h-4 w-4 fill-emerald-500 text-emerald-500" />
                        Saved
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="line-clamp-1 text-base font-bold leading-tight text-foreground transition group-hover:text-primary">
                        {recipe.title}
                      </h3>
                      <span className="flex items-center gap-1 text-xs font-bold text-amber-500 shrink-0">
                        <Star size={14} className="fill-amber-500 text-amber-500" />
                        <span className="text-foreground">{ratingValue}</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="line-clamp-1">By {creatorName}</span>
                      <span className="flex items-center gap-1">
                        <Clock3 size={14} />
                        <span>{cookTime > 0 ? `${cookTime} min` : "—"}</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <ChefHat size={14} />
                        <span className="capitalize">{recipe.difficulty || "—"}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <ArrowUpRight size={14} />
                        <span>View</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleShare(recipe.id as string, (recipe.title as string) || "Recipe");
                        }}
                        className="gap-1 text-xs h-9 rounded-xl"
                      >
                        <Share2 size={14} />
                        Share
                      </Button>

                      <Button
                        variant="destructive"
                        size="sm"
                        disabled={isRemovingSaved}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUnsave(recipe.id);
                        }}
                        className="gap-1 text-xs h-9 rounded-xl bg-rose-500/10 text-rose-600 hover:bg-rose-500 hover:text-white dark:bg-rose-950/30 dark:text-rose-400 shadow-none disabled:opacity-60"
                      >
                        <BookmarkX size={14} />
                        Unsave
                      </Button>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
