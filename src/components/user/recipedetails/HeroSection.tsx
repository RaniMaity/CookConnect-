"use client";

import { useEffect, useRef } from "react";
import { ChefHat, Clock3, Users, Flame } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import VideoPlayer from "./VideoPlayer";
import HeroActions from "./HeroActions";
import NutritionProgress from "./NutritionProgress";
import RecipeDetailActions from "./RecipeDetailActions";

import { useGetRecipeById, useRecordRecipeView } from "@/hooks/useRecipes";

interface HeroSectionProps {
  recipeId: string;
}

export default function HeroSection({ recipeId }: HeroSectionProps) {
  const queryClient = useQueryClient();
  const hasIncremented = useRef(false);

  const {
    data: recipe,
    isPending,
    error,
  } = useGetRecipeById(recipeId);

  // 🟢 New View Record Mutation Hook
  const recordView = useRecordRecipeView();

  // 🟢 Strict Mode Safe View Increment Effect
  useEffect(() => {
    if (!recipe?.id || hasIncremented.current) return;

    hasIncremented.current = true;

    recordView.mutate(recipe.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["recipe", recipe.id],
        });

        queryClient.invalidateQueries({
          queryKey: ["recipes"],
        });

        queryClient.invalidateQueries({
          queryKey: ["explore-recipes"],
        });
      },
    });
  }, [recipe?.id]);

  if (isPending) {
    return (
      <section className="grid lg:grid-cols-[2fr_380px] gap-8 animate-pulse">
        <div className="h-[460px] rounded-3xl bg-muted" />
        <div className="h-[460px] rounded-3xl bg-muted" />
      </section>
    );
  }

  if (error || !recipe) {
    return (
      <div className="rounded-2xl border p-6 text-center text-sm text-muted-foreground">
        Failed to load recipe details.
      </div>
    );
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[2fr_380px]">
      {/* LEFT SIDE */}
      <div className="space-y-7">
        <div className="relative">
          {/* Image / Video */}
          <VideoPlayer recipeId={recipeId} />

          {/* Like / Save / Share */}
          <HeroActions recipeId={recipeId} />
        </div>

        {/* CONTENT */}
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-amber-500 px-4 py-1 text-xs font-bold text-black">
              {recipe.cuisine_type}
            </span>
            <span className="rounded-full border px-4 py-1 text-xs">
              {recipe.difficulty}
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-tight">
            {recipe.title}
          </h1>

          <p className="text-muted-foreground leading-7">
            {recipe.description}
          </p>

          {/* Edit / Delete Actions */}
          <RecipeDetailActions
            recipeId={recipe.id}
            authorId={recipe.user_id}
          />

          {/* Creator */}
          <div className="flex items-center gap-4 border-t pt-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white font-bold">
              {recipe.creatorName?.charAt(0) || "C"}
            </div>
            <div>
              <h4 className="font-semibold">
                {recipe.creatorName}
              </h4>
              <p className="text-sm text-muted-foreground">
                Recipe Creator
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-2xl border p-4">
              <Clock3 size={18} />
              <p className="mt-2 text-xs text-muted-foreground">Prep</p>
              <strong>{recipe.prep_time_min} mins</strong>
            </div>

            <div className="rounded-2xl border p-4">
              <ChefHat size={18} />
              <p className="mt-2 text-xs text-muted-foreground">Cook</p>
              <strong>{recipe.cook_time_min} mins</strong>
            </div>

            <div className="rounded-2xl border p-4">
              <Users size={18} />
              <p className="mt-2 text-xs text-muted-foreground">Servings</p>
              <strong>{recipe.servings}</strong>
            </div>

            <div className="rounded-2xl border p-4">
              <Flame size={18} />
              <p className="mt-2 text-xs text-muted-foreground">Calories</p>
              <strong>{recipe.calories} kcal</strong>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <NutritionProgress recipeId={recipeId} />
    </section>
  );
}