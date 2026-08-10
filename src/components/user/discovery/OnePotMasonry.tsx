"use client";

import { CookingPot, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useDiscoveryTaggedRecipes } from "@/hooks/useDiscovery";
import DiscoveryCard from "./DiscoveryCard";
import { DiscoveryRecipe } from "@/types/discovery.types";

const masonryPattern: Array<"large" | "small"> = ["large", "small", "small", "large"];

export default function OnePotMasonry() {
  const { data: recipes = [], isLoading } = useDiscoveryTaggedRecipes("onePot");

  if (isLoading) {
    return (
      <div className="flex h-80 items-center justify-center rounded-3xl bg-muted">
        <Loader2 className="animate-spin text-[#C76D1F]" size={28} />
      </div>
    );
  }

  if (recipes.length === 0) {
    return null;
  }

  const displayRecipes = (recipes as DiscoveryRecipe[]).slice(0, 4);

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className="space-y-5"
    >
      <div>
        <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C76D1F]">
          <CookingPot size={12} />
          Easy One-Pan
        </span>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          One-Pot Meals
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start">
        {displayRecipes.map((recipe, index) => {
          const size = masonryPattern[index] || "default";
          const isLarge = size === "large";

          return (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            >
              <DiscoveryCard
                recipe={recipe}
                badge="🍳 One-Pot"
                size={isLarge ? "large" : "small"}
                tightLayout
              />
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
