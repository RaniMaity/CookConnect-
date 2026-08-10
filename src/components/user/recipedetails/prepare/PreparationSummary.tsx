"use client";

import { Clock3, ChefHat, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useGetRecipeById } from "@/hooks/useRecipes";


export default function PreparationSummary({ recipeId }: { recipeId: string }) {
  const { data: recipe } = useGetRecipeById(recipeId);

  if (!recipe) return null;

  const steps = recipe.steps || [];
  const totalSteps = steps.length;

  const totalTime = `${(Number(recipe.prep_time_min) || 0) + (Number(recipe.cook_time_min) || 0)} mins`;
  const servings = recipe.servings || 1;
  const difficulty = recipe.difficulty || "Medium";

  const completedSteps = steps.filter((step: any) => step.status === "completed").length;
  const progress = totalSteps === 0 ? 0 : (completedSteps / totalSteps) * 100;

  return (
    <div className="space-y-6 rounded-3xl border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Preparation Steps</h2>
          <p className="mt-1 text-sm text-muted-foreground">Complete each step while cooking.</p>
        </div>
        <Badge variant="secondary" className="rounded-full px-4 py-1">
          {totalSteps} Steps
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock3 size={16} />
            <span className="text-sm">Total Time</span>
          </div>
          <p className="mt-2 font-semibold">{totalTime}</p>
        </div>

        <div className="rounded-2xl border p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users size={16} />
            <span className="text-sm">Servings</span>
          </div>
          <p className="mt-2 font-semibold">{servings} People</p>
        </div>

        <div className="rounded-2xl border p-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <ChefHat size={16} />
            <span className="text-sm">Difficulty</span>
          </div>
          <p className="mt-2 font-semibold">{difficulty}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span>Cooking Progress</span>
          <span className="font-medium">
            {completedSteps}/{totalSteps}
          </span>
        </div>
        <Progress value={progress} />
      </div>
    </div>
  );
}