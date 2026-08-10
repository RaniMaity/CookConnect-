"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Clock, Star, MessageSquare } from "lucide-react";
import { incrementRecipeViews } from "@/services/discovery.service";

interface Recipe {
  id: string;
  title: string;
  image_url: string;
  cook_time_min?: number;
  prep_time_min?: number;
  cooking_time?: number;
  view_count?: number;
  cuisine_type?: string;
  category?: string;
  rating?: number | string;
  comments_count?: number;
}

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  // ⏱️ Dynamic Cooking / Prep Time
  const displayTime =
    recipe.cook_time_min ||
    recipe.prep_time_min ||
    recipe.cooking_time ||
    15;

  const displayCategory = recipe.cuisine_type || recipe.category || "Main Course";

  // ⭐ Dynamic Rating Formatting
  const ratingValue = Number(recipe.rating) || 0;
  const displayRating = ratingValue > 0 ? ratingValue.toFixed(1) : "New";

  const handleCardClick = () => {
    // Increment view count in Supabase atomic function on click
    incrementRecipeViews(recipe.id);
  };

  return (
    <Link href={`/recipe/${recipe.id}`} onClick={handleCardClick}>
      <div className="group relative cursor-pointer overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
        
        {/* Recipe Image Container */}
        <div className="relative h-48 w-full overflow-hidden bg-stone-100 dark:bg-zinc-800">
          <Image
            src={recipe.image_url || "/placeholder-recipe.jpg"}
            alt={recipe.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Cuisine / Category Badge */}
          <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase text-white backdrop-blur-md">
            {displayCategory}
          </span>

          {/* ⭐ Rating Badge on Image */}
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-md bg-amber-500 px-2 py-1 text-[11px] font-extrabold text-white shadow-md">
            <Star size={12} className="fill-white text-white" />
            {displayRating}
          </span>
        </div>

        {/* Content Body */}
        <div className="p-4 space-y-3">
          <h3 className="line-clamp-1 text-base font-bold text-stone-900 group-hover:text-amber-500 dark:text-zinc-100 transition-colors">
            {recipe.title}
          </h3>

          {/* Card Footer Stats: Cook Time, Views & Reviews Count */}
          <div className="flex items-center justify-between text-xs font-semibold text-stone-500 dark:text-zinc-400 pt-2 border-t border-stone-100 dark:border-zinc-800/80">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-500" />
              {displayTime} Mins
            </span>

            <div className="flex items-center gap-3">
              {/* Comments / Review Count */}
              <span className="flex items-center gap-1 text-stone-600 dark:text-zinc-400 font-medium">
                <MessageSquare className="h-3.5 w-3.5 text-stone-400 dark:text-zinc-500" />
                {recipe.comments_count || 0}
              </span>

              {/* Views Count */}
              <span className="flex items-center gap-1 text-stone-700 dark:text-zinc-300 font-bold">
                <Eye className="h-3.5 w-3.5 text-stone-400 dark:text-zinc-500" />
                {recipe.view_count || 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}