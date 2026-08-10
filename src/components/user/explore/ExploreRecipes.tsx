"use client";

import React, { useEffect } from "react";
import { Loader2, UtensilsCrossed, LayoutGrid, Rows3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useExploreStore } from "@/store/useExploreStore";
import { useExploreRecipes } from "@/hooks/useExploreRecipes";
import RecipeCard from "./RecipeCard";

export default function ExploreRecipes() {
  const { viewMode, setViewMode, resetFilters } = useExploreStore();
  const {
    data,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isLoading,
  } = useExploreRecipes();

  useEffect(() => {
    const handleScroll = () => {
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;

      if (bottom && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const allRecipes =
    data?.pages?.flatMap((group: any) => (Array.isArray(group) ? group : [])) || [];

  return (
    <section className="px-2 py-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Explore All Recipes
        </h2>

        <div className="flex items-center rounded-xl border border-border bg-card p-1">
          <Button
            size="icon"
            variant={viewMode === "grid" ? "default" : "ghost"}
            onClick={() => setViewMode("grid")}
            className="h-8 w-8 rounded-lg"
          >
            <LayoutGrid size={16} />
          </Button>
          <Button
            size="icon"
            variant={viewMode === "list" ? "default" : "ghost"}
            onClick={() => setViewMode("list")}
            className="h-8 w-8 rounded-lg"
          >
            <Rows3 size={16} />
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div
          className={
            viewMode === "grid"
              ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
              : "flex flex-col gap-6"
          }
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div
              key={n}
              className="h-[340px] animate-pulse rounded-2xl bg-muted"
            />
          ))}
        </div>
      ) : allRecipes.length === 0 ? (
        <div className="my-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/50 p-12 text-center">
          <UtensilsCrossed size={36} className="text-muted-foreground mb-3" />
          <h3 className="text-lg font-bold">No recipes found!</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try searching for other title or ingredients.
          </p>
          <Button onClick={resetFilters} className="mt-4 rounded-xl">
            Reset Filters
          </Button>
        </div>
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
              : "flex flex-col gap-6"
          }
        >
          {allRecipes.map((recipe: any, index: number) => (
            <RecipeCard key={recipe.id} recipe={recipe} priority={index === 0} />
          ))}
        </div>
      )}

      {isFetchingNextPage && (
        <div className="mt-8 flex justify-center py-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary animate-pulse">
            <Loader2 className="animate-spin" size={18} />
            Loading more recipes...
          </div>
        </div>
      )}
    </section>
  );
}
