"use client";

import Image from "next/image";
import { Clock3, Loader2, Plus, Search, GripVertical, Star, X } from "lucide-react";
import { usePlannerStore } from "@/store/usePlannerStore";
import { useSuggestedRecipes } from "@/hooks/useMealPlanner";
import { MEAL_SLOT_TO_CATEGORY } from "@/services/explore.service";

export default function SuggestionSidebar() {
  const {
    openQuickAddModal,
    sidebarSearch,
    setSidebarSearch,
    suggestionMealType,
    suggestionVisibleCount,
    loadMoreSuggestions,
  } = usePlannerStore();
  const { data: allRecipes = [], isLoading } = useSuggestedRecipes();

  const visibleRecipes = allRecipes.slice(0, suggestionVisibleCount);
  const hasMore = allRecipes.length > suggestionVisibleCount;
  const priorityCategory = suggestionMealType
    ? MEAL_SLOT_TO_CATEGORY[suggestionMealType]
    : null;

  const handleDragStart = (e: React.DragEvent, recipe: any) => {
    e.dataTransfer.setData("application/json", JSON.stringify(recipe));
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <aside className="sticky top-20 h-fit w-[260px] rounded-2xl border border-gray-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950 shadow-sm">
      <h3 className="text-base font-bold text-[#173124] dark:text-white">Suggested Recipes</h3>
      <p className="mt-0.5 text-xs text-gray-500 dark:text-zinc-400">
        {priorityCategory
          ? `${priorityCategory} first, then others`
          : "Drag to plan or click +"}
      </p>

      <div className="relative mt-3">
        <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
        <input
          type="text"
          placeholder="Search suggestions..."
          value={sidebarSearch}
          onChange={(e) => setSidebarSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-gray-50 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#173124] dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
        />
        {sidebarSearch && (
          <button
            onClick={() => setSidebarSearch("")}
            className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200"
          >
            <X size={12} />
          </button>
        )}
      </div>

      <div className="mt-4 space-y-3 max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
        {isLoading ? (
          <div className="flex h-32 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#C76D1F]" />
          </div>
        ) : visibleRecipes.length === 0 ? (
          <p className="text-xs text-gray-400 py-4 text-center">No recipes found.</p>
        ) : (
          visibleRecipes.map((meal) => {
            const prepTime = Number(meal.prep_time_min) || Number(meal.prep_time) || 0;
            const cookTime = Number(meal.cook_time_min) || Number(meal.cook_time) || 0;

            const totalTime =
              prepTime + cookTime > 0
                ? prepTime + cookTime
                : Number(meal.total_time) || 35;

            const displayRating = meal.calculatedRating || meal.rating || "N/A";
            const isPriority =
              priorityCategory &&
              meal.category?.toLowerCase() === priorityCategory.toLowerCase();

            return (
              <div
                key={meal.id}
                draggable
                onDragStart={(e) => handleDragStart(e, meal)}
                className="group relative flex items-center gap-2 rounded-xl border border-gray-100 bg-white p-2 shadow-xs transition hover:border-[#173124] hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 cursor-grab active:cursor-grabbing"
              >
                <div className="text-gray-300 hover:text-gray-600 dark:text-zinc-600 dark:hover:text-zinc-300 flex-shrink-0">
                  <GripVertical size={16} />
                </div>

                <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-zinc-800">
                  {meal.image_url ? (
                    <Image src={meal.image_url} alt={meal.title} fill className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[9px] text-gray-400">No Img</div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="line-clamp-1 text-xs font-bold text-[#173124] dark:text-white">{meal.title}</h4>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-gray-500 dark:text-zinc-400">
                    {meal.category && (
                      <span
                        className={
                          isPriority
                            ? "rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                            : ""
                        }
                      >
                        {meal.category}
                      </span>
                    )}
                    <span className="flex items-center gap-0.5 text-amber-500 font-medium">
                      <Star size={10} fill="currentColor" /> {displayRating}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Clock3 size={10} /> {totalTime}m
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  title="Quick Add"
                  onClick={(e) => {
                    e.stopPropagation();
                    openQuickAddModal(meal);
                  }}
                  className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 hover:bg-[#173124] hover:text-white dark:bg-emerald-950/50 dark:text-emerald-400 transition"
                >
                  <Plus size={14} />
                </button>
              </div>
            );
          })
        )}

        {hasMore && (
          <button
            onClick={loadMoreSuggestions}
            className="mt-2 w-full rounded-xl border border-dashed border-gray-300 py-2 text-xs font-semibold text-gray-600 hover:border-[#173124] hover:text-[#173124] dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-white transition"
          >
            Load More Recipes
          </button>
        )}
      </div>
    </aside>
  );
}
