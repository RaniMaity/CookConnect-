"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Clock3, Star, Flame, Loader2, Sparkles } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getTopRatedRecipesSupabaseFn } from "@/services/explore.service";
import styles from "@/styles/TrendingHero.module.css";

export default function TopRatedRecipes() {
  const { data: recipes = [], isLoading } = useQuery({
    queryKey: ["top-rated-recipes"],
    queryFn: getTopRatedRecipesSupabaseFn,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const rightRecipes = recipes.slice(0, 2);
  const rotatingRecipes = recipes.slice(2, 6);

  // Carousel timer state only
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (rotatingRecipes.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % rotatingRecipes.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [rotatingRecipes.length]);

  if (isLoading) {
    return (
      <div className="flex h-[300px] w-full items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={32} />
      </div>
    );
  }

  if (recipes.length === 0) {
    return null;
  }

  const activeHeroRecipe = rotatingRecipes[currentIndex] || rightRecipes[0];

  const heroTotalTime =
    (activeHeroRecipe?.prep_time_min || 0) + (activeHeroRecipe?.cook_time_min || 0) || 25;
  const heroChefName = activeHeroRecipe?.creatorName || "Community Chef";

  return (
    <section className="px-6 pt-2 pb-8">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-7 w-7 text-[#C76D1F]" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#173124] dark:text-white">
            Top Rated Recipes
          </h2>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_380px]">
        {/* LEFT LARGE CARD */}
        {activeHeroRecipe && (
          <div className={`${styles.card} relative h-[460px] overflow-hidden rounded-[30px]`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHeroRecipe.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full"
              >
                <Image
                  src={activeHeroRecipe.image_url || "/images/recipe-placeholder.svg"}
                  alt={activeHeroRecipe.title}
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 66vw"
                  className="object-cover"
                />

                <div className={styles.overlay} />

                <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 sm:p-10">
                  <span className="mb-4 w-fit rounded-full bg-[#C76D1F] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                    Featured Top Rated
                  </span>

                  <h2 className="max-w-xl text-3xl sm:text-5xl font-extrabold leading-tight text-white drop-shadow-sm line-clamp-2">
                    {activeHeroRecipe.title}
                  </h2>

                  <p className="mt-3 text-sm font-medium text-white/90">
                    By <span className="font-bold text-amber-300">{heroChefName}</span>
                  </p>

                  <div className="mt-6 flex flex-wrap gap-6 text-xs sm:text-sm font-semibold text-white">
                    <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                      <Clock3 size={16} className="text-amber-400" />
                      {heroTotalTime} mins
                    </div>

                    <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                      <Flame size={16} className="text-orange-400" />
                      {activeHeroRecipe.calories || 420} kcal
                    </div>

                    <div className="flex items-center gap-2 bg-amber-500/90 text-white px-3.5 py-1.5 rounded-xl font-bold shadow-md">
                      <Star size={16} fill="currentColor" />
                      {activeHeroRecipe.computedRating}
                    </div>
                  </div>

                  <Link href={`/recipe/${activeHeroRecipe.id}`}>
                    <Button className="mt-7 w-fit bg-white px-7 font-bold text-[#173124] hover:bg-amber-400 hover:text-black transition-all rounded-xl shadow-lg cursor-pointer">
                      View Recipe Details
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* RIGHT SIDE (Top 2) */}
        <div className="flex h-[460px] flex-col gap-6">
          {rightRecipes.map((recipe, idx) => {
            if (!recipe) return null;

            const sideTotalTime =
              (recipe.prep_time_min || 0) + (recipe.cook_time_min || 0) || 20;
            const sideChefName = recipe.creatorName || "Community Chef";

            return (
              <motion.article
                key={`${recipe.id}-${idx}`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative h-[232px] overflow-hidden rounded-[26px] border border-border/50 shadow-md"
              >
                <Image
                  src={recipe.image_url || "/images/recipe-placeholder.svg"}
                  alt={recipe.title}
                  fill
                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                <span className="absolute top-4 left-4 z-10 flex items-center gap-1 rounded-lg bg-amber-500/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-extrabold text-white shadow-md">
                  <Star size={13} fill="currentColor" />
                  #{idx + 1} Top Rated ({recipe.computedRating})
                </span>

                <div className="absolute bottom-0 left-0 right-0 z-10 p-5">
                  <Link href={`/recipe/${recipe.id}`}>
                    <h3 className="text-xl sm:text-2xl font-extrabold leading-tight text-white transition group-hover:text-amber-400 line-clamp-1 cursor-pointer">
                      {recipe.title}
                    </h3>
                  </Link>

                  <div className="mt-2 flex items-center justify-between text-xs text-white/80 border-t border-white/15 pt-2">
                    <span className="font-semibold text-white/90">By {sideChefName}</span>
                    <span className="flex items-center gap-1 font-semibold">
                      <Clock3 size={13} className="text-amber-400" />
                      {sideTotalTime} mins
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
