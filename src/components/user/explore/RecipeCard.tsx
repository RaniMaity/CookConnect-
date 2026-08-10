"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Bookmark, ArrowUpRight, Heart, Eye } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useExploreStore } from "@/store/useExploreStore";

import {
  useToggleLikeMutation,
  useToggleSaveMutation,
  useRateRecipeMutation,
} from "@/hooks/useExploreRecipes";

export default function RecipeCard({
  recipe,
  priority = false,
}: {
  recipe: any;
  priority?: boolean;
}) {
  const { viewMode } = useExploreStore();

  const toggleLikeMutation = useToggleLikeMutation();
  const toggleSaveMutation = useToggleSaveMutation();
  const rateRecipeMutation = useRateRecipeMutation();

  const cookTime = recipe.cook_time_min || recipe.cook_time || 0;
  const tag1 = recipe.cuisine_type || "RECIPE";
  const tag2 = cookTime > 0 ? `${cookTime} MINS COOK` : "15 MINS";
  const recipeImg = recipe.image_url || "/images/recipe-placeholder.svg";

  const creatorName = recipe.creatorName || recipe.users?.name || "Chef User";
  const creatorAvatar = recipe.creatorAvatar || recipe.users?.avatar || "/users/avatar-placeholder.svg";

  const likesCount = Number(recipe.likes_count || 0);
  const isLiked = Boolean(recipe.is_liked_by_user);
  
  const isSaved = Boolean(recipe.is_saved_by_user);
  const savesCount = Number(recipe.saves_count || 0);

  const displayRating = recipe.rating ? Number(recipe.rating).toFixed(1) : "New";

  // 🔴 Like Handler
  const handleToggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLikeMutation.mutate({ recipeId: recipe.id });
  };

  // 🟡 Updated Save Handler (Only recipeId passed without isSaved)
  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    toggleSaveMutation.mutate({
      recipeId: recipe.id,
    });
  };

  const handleGiveRating = (e: React.MouseEvent, rating: number) => {
    e.preventDefault();
    e.stopPropagation();
    rateRecipeMutation.mutate({ recipeId: recipe.id, rating });
  };

  return (
    <motion.article
      layout
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-xl ${
        viewMode === "list" ? "flex flex-col sm:flex-row" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          viewMode === "list"
            ? "h-[220px] sm:h-auto sm:w-[280px] shrink-0"
            : "h-[220px] w-full"
        }`}
      >
        <Link href={`/recipe/${recipe.id}`} className="relative block h-full w-full">
          <Image
            src={recipeImg}
            alt={recipe.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105 cursor-pointer"
          />
        </Link>

        <div className="absolute right-3 top-3 z-10 flex gap-2">
          {/* 🟡 Save Button */}
          <button
            type="button"
            onClick={handleToggleSave}
            disabled={toggleSaveMutation.isPending}
            className="flex h-9 items-center gap-1.5 rounded-full bg-background/90 px-3 shadow backdrop-blur transition hover:scale-105 cursor-pointer disabled:opacity-50"
          >
            <Bookmark
              size={16}
              className={isSaved ? "fill-amber-500 text-amber-500" : "text-muted-foreground"}
            />
            <span className="text-xs font-bold text-foreground">{savesCount}</span>
          </button>

          {/* 🔴 Like Button */}
          <button
            type="button"
            onClick={handleToggleLike}
            disabled={toggleLikeMutation.isPending}
            className="flex h-9 items-center gap-1.5 rounded-full bg-background/90 px-3 shadow backdrop-blur transition hover:scale-105 cursor-pointer disabled:opacity-50"
          >
            <Heart
              size={16}
              className={isLiked ? "fill-red-500 text-red-500" : "text-muted-foreground"}
            />
            <span className="text-xs font-bold text-foreground">{likesCount}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="rounded bg-orange-100 px-2 py-1 text-[10px] font-bold uppercase text-[#C76D1F] dark:bg-orange-950/40 dark:text-orange-400">
              {tag1}
            </span>
            <span className="rounded bg-muted px-2 py-1 text-[10px] font-bold uppercase text-muted-foreground">
              {tag2}
            </span>
          </div>

          <Link href={`/recipe/${recipe.id}`}>
            <h3 className="line-clamp-1 text-xl font-bold leading-tight text-foreground transition group-hover:text-primary cursor-pointer">
              {recipe.title}
            </h3>
          </Link>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {recipe.description || "Fresh and delicious culinary dish."}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <div className="flex items-center gap-2.5">
            <Avatar className="h-8 w-8">
              <AvatarImage src={creatorAvatar} alt={creatorName} />
              <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
                {creatorName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs font-semibold capitalize text-foreground">
              {creatorName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs font-bold text-muted-foreground">
              <Eye size={14} className="text-muted-foreground/80" />
              <span>{recipe.view_count || recipe.views || 0}</span>
            </span>

            <button
              type="button"
              onClick={(e) => handleGiveRating(e, 5)}
              disabled={rateRecipeMutation.isPending}
              title="Click to rate 5★"
              className="flex items-center gap-1 text-xs font-bold text-foreground hover:scale-105 cursor-pointer disabled:opacity-50"
            >
              <Star size={14} fill="#F59E0B" className="text-[#F59E0B]" />
              <span>{displayRating}</span>
            </button>

            <Link
              href={`/recipe/${recipe.id}`}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
