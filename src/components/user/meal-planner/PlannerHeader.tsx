"use client";

import { Button } from "@/components/ui/button";
import { CalendarDays, ShoppingCart, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { usePlannerStore } from "@/store/usePlannerStore";
import { useGenerateGrocery } from "@/hooks/useMealPlanner";

export default function PlannerHeader() {
  const { weekDays, nextWeek, prevWeek } = usePlannerStore();
  const { mutate: generateGrocery, isPending } = useGenerateGrocery();

  return (
    <section className="mb-8 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-[#173124] dark:text-white">
          Meal Planner
        </h1>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center rounded-xl border border-gray-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm">
            <button
              onClick={prevWeek}
              className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
              title="Previous Week"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-2 px-3 text-xs font-semibold text-gray-700 dark:text-zinc-200">
              <CalendarDays size={15} className="text-[#173124] dark:text-emerald-400" />
              <span>
                {weekDays[0]?.displayDate} - {weekDays[6]?.displayDate}
              </span>
            </div>
            <button
              onClick={nextWeek}
              className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
              title="Next Week"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button
          onClick={() => generateGrocery()}
          disabled={isPending}
          className="h-11 rounded-xl bg-[#C76D1F] px-6 text-white hover:bg-[#b96219] disabled:opacity-50 font-semibold shadow-md shadow-[#C76D1F]/20 transition"
        >
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <ShoppingCart className="mr-2 h-4 w-4" />
          )}
          Generate Grocery List
        </Button>
      </div>
    </section>
  );
}