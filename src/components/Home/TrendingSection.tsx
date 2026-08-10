"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Star,
  Flame,
  Loader2,
  Sparkles,
  RotateCw,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import { useQuery } from "@tanstack/react-query";
import { getDynamicTrendingRecipesSupabaseFn } from "@/services/explore.service";

import "swiper/css";
import "swiper/css/navigation";

import styles from "@/styles/TrendingSection.module.css";

export default function TrendingSection() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const { data: recipes = [], isLoading } = useQuery({
    queryKey: ["trending-recipes-home"],
    queryFn: getDynamicTrendingRecipesSupabaseFn,
  });

  const [activeFlippedIndex, setActiveFlippedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (recipes.length === 0) return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      setActiveFlippedIndex(currentIndex);

      setTimeout(() => {
        setActiveFlippedIndex(null);
      }, 1800);

      currentIndex = (currentIndex + 1) % recipes.length;
    }, 3600);

    return () => clearInterval(interval);
  }, [recipes.length]);

  if (isLoading) {
    return (
      <section className="bg-[#F8F9FA] py-20 dark:bg-zinc-950 flex items-center justify-center">
        <Loader2 className="animate-spin text-[#C76D1F]" size={36} />
      </section>
    );
  }

  if (!isLoading && recipes.length === 0) return null;

  return (
    <section className="bg-[#F8F9FA] py-20 transition-colors dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <span className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-widest text-[#C76D1F]">
              <Sparkles size={16} /> Trending Recipes 🔥
            </span>
            <h2 className="mt-3 text-4xl font-extrabold text-[#173124] dark:text-white lg:text-5xl">
              Most Loved Right Now
            </h2>
            <p className="mt-4 max-w-xl text-gray-500 dark:text-zinc-400">
              Fresh recipes loved by thousands of home chefs. Auto-inspected for nutrition & metrics.
            </p>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button ref={prevRef} className={styles.navigationButton}>
              <ChevronLeft size={18} />
            </button>
            <button ref={nextRef} className={styles.navigationButton}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Navigation]}
          loop={recipes.length > 3}
          speed={900}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          slidesPerGroup={1}
          spaceBetween={24}
          slidesPerView={1}
          onBeforeInit={(swiper: SwiperClass) => {
            if (
              swiper.params.navigation &&
              typeof swiper.params.navigation !== "boolean"
            ) {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!pb-6"
        >
          {recipes.map((recipe: any, index: number) => {
            const isFlipped = activeFlippedIndex === index;

            return (
              <SwiperSlide key={recipe.id} className="py-2">
                <div className="h-[430px] w-full [perspective:1000px]">
                  <motion.div
                    className="relative h-full w-full rounded-[28px] [transform-style:preserve-3d] transition-transform duration-700 ease-in-out cursor-pointer"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                  >
                    <div className="absolute inset-0 flex flex-col justify-between rounded-[28px] border border-gray-200 bg-white p-5 shadow-sm [backface-visibility:hidden] dark:border-zinc-800 dark:bg-zinc-900">
                      <div>
                        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gray-100 dark:bg-zinc-800">
                          <Image
                            src={recipe.image_url || "/placeholder-recipe.jpg"}
                            alt={recipe.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-amber-500 backdrop-blur-md dark:bg-zinc-900/90 shadow-sm">
                            <Star size={14} fill="#F59E0B" stroke="#F59E0B" />
                            <span>{recipe.computedRating}</span>
                          </div>

                          <div className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase text-white backdrop-blur-md">
                            {recipe.cuisine_type || recipe.category || "Main Course"}
                          </div>
                        </div>

                        <Link href={`/recipe/${recipe.id}`}>
                          <h3 className="mt-4 text-xl font-bold leading-snug text-[#173124] hover:text-[#C76D1F] transition-colors dark:text-white line-clamp-1">
                            {recipe.title}
                          </h3>
                        </Link>

                        <div className="mt-4 flex items-center justify-between text-sm text-gray-500 dark:text-zinc-400">
                          <div className="flex items-center gap-1.5 font-semibold">
                            <Clock3 size={16} className="text-[#C76D1F]" />
                            <span>{recipe.cookTimeDisplay}</span>
                          </div>
                          <span className="rounded-full bg-[#F5F5F4] px-3 py-1 text-xs font-bold text-[#173124] dark:bg-zinc-800 dark:text-white">
                            {recipe.difficulty || "Medium"}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setActiveFlippedIndex(isFlipped ? null : index);
                          }}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                          title="Quick Inspect"
                        >
                          <RotateCw size={14} />
                        </button>

                        <Link
                          href={`/recipe/${recipe.id}`}
                          className="flex-1 flex h-10 items-center justify-center gap-2 rounded-xl bg-[#173124] text-white text-xs font-bold transition hover:bg-[#234837]"
                        >
                          View Full Recipe
                        </Link>
                      </div>
                    </div>

                    <div className="absolute inset-0 flex flex-col justify-between rounded-[28px] border border-[#173124] bg-[#173124] p-6 text-white shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <div>
                        <div className="flex items-center justify-between border-b border-white/10 pb-3">
                          <h3 className="text-xl font-bold text-[#C76D1F] line-clamp-1">
                            {recipe.title}
                          </h3>
                          <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                            Trending
                          </span>
                        </div>

                        <div className="mt-6 space-y-4">
                          <div className="flex items-center justify-between border-b border-white/10 pb-2">
                            <span className="flex items-center gap-2 text-sm text-gray-300">
                              <Flame size={16} className="text-amber-400" /> Calories
                            </span>
                            <span className="font-bold">{recipe.calories || 350} kcal</span>
                          </div>

                          <div className="flex items-center justify-between border-b border-white/10 pb-2">
                            <span className="flex items-center gap-2 text-sm text-gray-300">
                              <Clock3 size={16} className="text-emerald-400" /> Cook Time
                            </span>
                            <span className="font-bold">{recipe.cookTimeDisplay}</span>
                          </div>

                          <div className="flex items-center justify-between border-b border-white/10 pb-2">
                            <span className="text-sm text-gray-300">Protein</span>
                            <span className="font-bold">{recipe.protein || 15}g</span>
                          </div>

                          <div className="flex items-center justify-between border-b border-white/10 pb-2">
                            <span className="text-sm text-gray-300">Chef</span>
                            <span className="font-bold capitalize text-amber-300">{recipe.creatorName}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setActiveFlippedIndex(null);
                          }}
                          className="px-3 py-2.5 rounded-xl border border-white/20 text-xs font-semibold hover:bg-white/10"
                        >
                          Back
                        </button>
                        <Link
                          href={`/recipe/${recipe.id}`}
                          className="flex-1 rounded-xl bg-[#C76D1F] py-2.5 text-center text-xs font-bold text-white transition hover:bg-[#b05d18] shadow-md"
                        >
                          View Full Details →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}
