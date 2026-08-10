"use client";

import { Flame } from "lucide-react";

type MealCardProps = {
  title: string;
  calories: string;
  dark?: boolean;
};

const MealCard = ({ title, calories, dark = false }: MealCardProps) => {
  return (
    <article
      className={`group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        dark ? "border-[#173124] bg-[#173124]" : "border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
      }`}
    >
      <div className="p-4">
        <h3 className={`line-clamp-2 text-sm font-semibold leading-6 ${dark ? "text-white" : "text-[#173124] dark:text-white"}`}>
          {title}
        </h3>

        <div className={`mt-3 flex items-center gap-2 text-xs ${dark ? "text-white/80" : "text-gray-500 dark:text-zinc-400"}`}>
          <Flame className="h-4 w-4 text-[#C76D1F]" />
          <span>{calories}</span>
        </div>
      </div>
    </article>
  );
};

export default MealCard;