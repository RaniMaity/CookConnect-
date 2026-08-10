"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Leaf, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useDiscoveryTaggedRecipes } from "@/hooks/useDiscovery";
import DiscoveryCard from "./DiscoveryCard";
import { DiscoveryRecipe } from "@/types/discovery.types";

function getSeasonalBadge(recipe: DiscoveryRecipe) {
  const seasonal = recipe.tags?.find((tag) =>
    ["Summer", "Spring", "Autumn", "Winter", "All Season"].includes(tag)
  );
  return seasonal ? `🍂 ${seasonal}` : "🍂 Seasonal";
}

export default function SeasonalCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { data: recipes = [], isLoading } = useDiscoveryTaggedRecipes("seasonal");

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = direction === "left" ? -320 : 320;
    scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  if (isLoading) {
    return (
      <div className="flex h-72 items-center justify-center rounded-3xl bg-muted">
        <Loader2 className="animate-spin text-[#C76D1F]" size={28} />
      </div>
    );
  }

  if (recipes.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className="space-y-5"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C76D1F]">
            <Leaf size={12} />
            Seasonal Picks
          </span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Seasonal Recipes
          </h2>
        </div>

        <div className="hidden gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-muted"
            aria-label="Scroll seasonal recipes left"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-muted"
            aria-label="Scroll seasonal recipes right"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="-mx-1 flex gap-5 overflow-x-auto px-1 pb-2 snap-x snap-mandatory scrollbar-none"
      >
        {(recipes as DiscoveryRecipe[]).map((recipe, index) => (
          <motion.div
            key={recipe.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="w-[280px] shrink-0 snap-start sm:w-[300px]"
          >
            <DiscoveryCard recipe={recipe} badge={getSeasonalBadge(recipe)} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
