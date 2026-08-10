"use client";

import { CircleHelp, Leaf, PiggyBank } from "lucide-react";
import { useMealPlans } from "@/hooks/useMealPlanner";

export default function BottomInfoCards() {
  const { data: mealPlans = [] } = useMealPlans();

  const stats = mealPlans.reduce(
    (acc, item) => {
      if (item?.recipes) {
        acc.calories += Number(item.recipes.calories || 0);
        acc.protein += Number(item.recipes.protein || 0);
        acc.carbs += Number(item.recipes.carbs || 0);
        acc.fat += Number(item.recipes.fat || 0);
      }
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const targetCalories = 2200 * 7;
  const avgDailyCalories = Math.round(stats.calories / 7);
  const progressPercent = Math.min(Math.round((stats.calories / targetCalories) * 100), 100);

  return (
    <section className="mt-10 grid gap-5 lg:grid-cols-[2fr_1fr_1fr]">
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-[#173124] dark:text-white">Weekly Nutrition Goal</h3>
          <CircleHelp size={20} className="text-gray-400" />
        </div>

        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm font-medium text-gray-600 dark:text-zinc-300">Calories (Avg/Day)</p>
          <p className="text-lg font-bold text-[#173124] dark:text-white">
            {avgDailyCalories.toLocaleString()} / 2,200 kcal
          </p>
        </div>

        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-[#173124] transition-all duration-500 dark:bg-emerald-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gray-100 pt-6 dark:border-zinc-800">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Protein</p>
            <h4 className="mt-1 text-2xl font-bold text-[#173124] dark:text-white">{stats.protein}g</h4>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Carbs</p>
            <h4 className="mt-1 text-2xl font-bold text-[#173124] dark:text-white">{stats.carbs}g</h4>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Fat</p>
            <h4 className="mt-1 text-2xl font-bold text-[#173124] dark:text-white">{stats.fat}g</h4>
          </div>
        </div>
      </div>

      <div className="flex min-h-[170px] flex-col justify-between rounded-2xl bg-[#D8F0DC] p-6 dark:bg-[#1a3826]">
        <Leaf size={32} className="text-[#173124] dark:text-emerald-400" />
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#173124] dark:text-zinc-300">Sustainability Score</p>
          <h3 className="mt-1 text-3xl font-bold text-[#173124] dark:text-white">High (A+)</h3>
        </div>
      </div>

      <div className="flex min-h-[170px] flex-col justify-between rounded-2xl bg-[#FFD9A8] p-6 dark:bg-[#5c3a16]">
        <PiggyBank size={32} className="text-[#4B2A00] dark:text-amber-200" />
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-[#4B2A00] dark:text-zinc-300">Est. Weekly Budget</p>
          <h3 className="mt-1 text-3xl font-bold text-[#4B2A00] dark:text-white">$142.00</h3>
        </div>
      </div>
    </section>
  );
}