"use client";

import { Search, X, Loader2, Plus, Check } from "lucide-react";
import { usePlannerStore } from "@/store/usePlannerStore";
import { useSearchRecipes, useAddMealPlan } from "@/hooks/useMealPlanner";

export default function AddRecipeModal() {
  const { addRecipeModal, closeAddRecipeModal, searchQuery, setSearchQuery, addedRecipeIds } =
    usePlannerStore();
  const { isOpen, dateStr, mealType } = addRecipeModal;

  const { data: recipes = [], isLoading } = useSearchRecipes();
  const { mutate: addMeal, isPending } = useAddMealPlan();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
        <div className="flex items-center justify-between border-b pb-3 dark:border-zinc-800">
          <div>
            <h3 className="text-lg font-bold text-[#173124] dark:text-white capitalize">
              Add Recipe to {mealType}
            </h3>
            <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">{dateStr}</p>
          </div>
          <button onClick={closeAddRecipeModal} className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800">
            <X size={18} />
          </button>
        </div>

        <div className="relative mt-4">
          <Search size={18} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#173124] dark:border-zinc-800 dark:bg-zinc-800 dark:text-white"
          />
        </div>

        <div className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1">
          {isLoading ? (
            <div className="flex justify-center py-6">
              <Loader2 className="animate-spin text-[#173124]" size={24} />
            </div>
          ) : recipes.length === 0 ? (
            <p className="py-6 text-center text-xs text-gray-500">No recipes found.</p>
          ) : (
            recipes.map((recipe: any) => {
              const isAdded = addedRecipeIds.includes(recipe.id);
              return (
                <div key={recipe.id} className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-white">{recipe.title}</h4>
                    <p className="text-xs text-gray-500">{recipe.calories || 0} kcal • {recipe.category || "General"}</p>
                  </div>
                  <button
                    onClick={() => addMeal({ date: dateStr, meal_type: mealType, recipe_id: recipe.id })}
                    disabled={isPending}
                    className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      isAdded
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                        : "bg-[#173124] text-white hover:bg-[#12271d]"
                    }`}
                  >
                    {isAdded ? <><Check size={14} /> Added</> : <><Plus size={14} /> Add</>}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="mt-5 flex justify-end border-t pt-3 dark:border-zinc-800">
          <button onClick={closeAddRecipeModal} className="rounded-xl bg-gray-100 dark:bg-zinc-800 px-5 py-2 text-xs font-semibold text-gray-700 dark:text-zinc-300">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}