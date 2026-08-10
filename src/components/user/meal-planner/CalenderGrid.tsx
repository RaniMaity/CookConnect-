"use client";

import { useState } from "react";
import Image from "next/image";
import { usePlannerStore } from "@/store/usePlannerStore";
import { useMealPlans, useDeleteMealPlan, useAddMealPlan } from "@/hooks/useMealPlanner";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, Utensils, Trash2, Edit2, ImageOff } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner", "Snack"];

export default function CalendarGrid() {
  const { nextWeek, prevWeek, weekDays, openAddRecipeModal, openEditMealModal } = usePlannerStore();
  const { data: mealPlans = [] } = useMealPlans();
  const { mutate: deleteMeal } = useDeleteMealPlan();
  const { mutate: addMeal } = useAddMealPlan();

  const [dragOverTarget, setDragOverTarget] = useState<string | null>(null);

  const headerDateRange = weekDays.length > 0
    ? `${weekDays[0].fullFormatted} - ${weekDays[6].fullFormatted}`
    : "";

  const getMealsForSlot = (dateStr: string, mealType: string) => {
    return mealPlans.filter(
      (item) => item.date === dateStr && item.meal_type === mealType
    );
  };

  const handleDragOver = (e: React.DragEvent, slotKey: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    setDragOverTarget(slotKey);
  };

  const handleDragLeave = () => {
    setDragOverTarget(null);
  };

  const handleDrop = (e: React.DragEvent, dateStr: string, mealType: string) => {
    e.preventDefault();
    setDragOverTarget(null);

    const recipeDataRaw = e.dataTransfer.getData("application/json");
    if (!recipeDataRaw) return;

    try {
      const recipe = JSON.parse(recipeDataRaw);
      if (recipe?.id) {
        addMeal({
          date: dateStr,
          meal_type: mealType,
          recipe_id: recipe.id,
        });
      }
    } catch (err) {
      console.error("Failed to parse dragged recipe:", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" onClick={prevWeek} className="h-9 w-9 rounded-xl">
            <ChevronLeft size={18} />
          </Button>
          <Button variant="outline" size="icon" onClick={nextWeek} className="h-9 w-9 rounded-xl">
            <ChevronRight size={18} />
          </Button>
          <span className="text-base sm:text-lg font-bold text-[#173124] dark:text-white ml-2">
            {headerDateRange}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
        {weekDays.map((day) => (
          <Card key={day.dateStr} className="border-gray-200/70 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm flex flex-col justify-between overflow-hidden">
            <CardHeader className="p-3 bg-emerald-50/40 dark:bg-emerald-950/20 border-b border-gray-100 dark:border-zinc-800 text-center">
              <span className="block text-xs font-bold uppercase text-emerald-800 dark:text-emerald-400">
                {day.day}
              </span>
              <span className="text-sm font-extrabold text-gray-800 dark:text-zinc-200">
                {day.monthFormatted}
              </span>
            </CardHeader>

            <CardContent className="p-2.5 space-y-4 flex-1">
              {MEAL_TYPES.map((mealType) => {
                const meals = getMealsForSlot(day.dateStr, mealType);
                const slotKey = `${day.dateStr}-${mealType}`;
                const isHovered = dragOverTarget === slotKey;

                return (
                  <div
                    key={mealType}
                    onDragOver={(e) => handleDragOver(e, slotKey)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, day.dateStr, mealType)}
                    className={`space-y-1.5 p-1 rounded-xl transition-colors ${
                      isHovered
                        ? "bg-emerald-100/70 ring-2 ring-emerald-500/50 dark:bg-emerald-900/40"
                        : ""
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-semibold text-gray-500 dark:text-zinc-400 border-b pb-1 border-gray-100 dark:border-zinc-800/80">
                      <span className="flex items-center gap-1">
                        <Utensils size={11} className="text-emerald-600 dark:text-emerald-400" />
                        {mealType}
                      </span>
                      <button
                        onClick={() => openAddRecipeModal(day.dateStr, mealType)}
                        className="flex items-center gap-0.5 text-[11px] font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <Plus size={12} /> Add
                      </button>
                    </div>

                    <div className="space-y-1.5 min-h-[32px]">
                      <AnimatePresence>
                        {meals.length > 0 ? (
                          meals.map((item) => (
                            <motion.div
                              key={item.id}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              className="group flex items-center justify-between gap-1.5 p-1.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-900/20 border border-emerald-100/80 dark:border-emerald-800/30 text-[11px]"
                            >
                              {/* 1. Recipe image */}
                              <div className="relative h-7 w-7 flex-shrink-0 overflow-hidden rounded-md bg-gray-100 dark:bg-zinc-800 border border-gray-200/50">
                                {item.recipes?.image_url ? (
                                  <Image
                                    src={item.recipes.image_url}
                                    alt={item.recipes.title || "Recipe"}
                                    fill
                                    className="object-cover"
                                  />
                                ) : (
                                  <div className="flex h-full items-center justify-center text-gray-400">
                                    <ImageOff size={10} />
                                  </div>
                                )}
                              </div>

                              {/* 2. Recipe name (title) */}
                              <span className="font-semibold text-emerald-950 dark:text-emerald-200 truncate flex-1 min-w-0" title={item.recipes?.title}>
                                {item.recipes?.title || "Recipe"}
                              </span>

                              {/* 3. Edit and delete buttons */}
                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition flex-shrink-0">
                                <button
                                  onClick={() => openEditMealModal(item)}
                                  className="p-0.5 text-emerald-700 hover:text-emerald-900 dark:text-emerald-300"
                                  title="Edit Meal"
                                >
                                  <Edit2 size={11} />
                                </button>
                                <button
                                  onClick={() => deleteMeal(item.id)}
                                  className="p-0.5 text-red-500 hover:text-red-700"
                                  title="Delete Meal"
                                >
                                  <Trash2 size={11} />
                                </button>
                              </div>
                            </motion.div>
                          ))
                        ) : (
                          <div className="text-[10px] text-gray-300 dark:text-zinc-600 italic py-1 border border-dashed border-transparent hover:border-gray-200 rounded text-center">
                            {isHovered ? "Drop Here" : "No meal added"}
                          </div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}