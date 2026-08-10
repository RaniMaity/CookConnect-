"use client";

import { motion } from "framer-motion";

import { adminCardClass } from "@/components/admin/common/AdminShell";

type Cuisine = {
  id: number;
  name: string;
  recipes: number;
  progress: number;
  color: string;
};

interface CuisineProgressProps {
  cuisines: Cuisine[];
}

export default function CuisineProgress({ cuisines }: CuisineProgressProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={adminCardClass}
    >
      <div className="border-b border-border/70 px-6 py-5">
        <h2 className="text-lg font-semibold text-foreground">Popular Cuisine Categories</h2>
      </div>

      <div className="space-y-6 px-6 py-6">
        {cuisines.length === 0 ? (
          <p className="py-4 text-center text-sm text-muted-foreground">No cuisine data available</p>
        ) : (
          cuisines.map((item) => (
            <div key={item.id}>
              <div className="mb-2 flex items-center justify-between">
                <h4 className="text-sm font-medium text-foreground">{item.name}</h4>
                <span className="text-[13px] font-semibold text-muted-foreground">
                  {item.recipes.toLocaleString()} Recipes
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 0.8, delay: item.id * 0.1 }}
                  className="h-full rounded-full"
                  style={{ background: item.color }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
