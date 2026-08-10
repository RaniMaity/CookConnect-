"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MessageSquare, Star } from "lucide-react";

import { adminCardClass } from "@/components/admin/common/AdminShell";
import type { DashboardTopRecipe } from "@/services/dashboard.service";

interface TopRecipesProps {
  recipes: DashboardTopRecipe[];
}

export default function TopRecipes({ recipes }: TopRecipesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={`${adminCardClass} flex h-full flex-col`}
    >
      <div className="border-b border-border/70 px-6 py-5">
        <h2 className="text-lg font-semibold text-foreground">Top Performing Recipes</h2>
        <p className="mt-1 text-sm text-muted-foreground">Ranked by likes and comments</p>
      </div>

      <div className="flex-1 divide-y divide-border/70 px-6 py-2">
        {recipes.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">No recipes yet</p>
        ) : (
          recipes.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-4">
              <div className="flex items-center gap-3.5">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
                  <Image src={item.image || "/images/recipe-placeholder.svg"} alt={item.title} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="line-clamp-1 text-sm font-semibold text-foreground">{item.title}</h4>
                  <div className="mt-1 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Heart size={13} /> {item.likes}</span>
                    <span className="flex items-center gap-1"><MessageSquare size={13} /> {item.comments}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
                <Star size={13} className="fill-current" />
                {item.rating}
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
