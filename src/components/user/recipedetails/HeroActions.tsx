"use client";

import { Heart, Bookmark, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useGetRecipeById,
  useDetailToggleLike,
  useDetailToggleSave,
} from "@/hooks/useRecipes";
import styles from "@/styles/HeroSection.module.css";

interface HeroActionsProps {
  recipeId: string;
}

export default function HeroActions({ recipeId }: HeroActionsProps) {
  const { data: recipe } = useGetRecipeById(recipeId);
  const toggleLike = useDetailToggleLike(recipeId);
  const toggleSave = useDetailToggleSave(recipeId);

  if (!recipe) return null;

  // Strict comparisons prevent values such as the string "false" from being
  // rendered as an active like/save state.
  const isLiked = recipe.is_liked_by_user === true;
  const isSaved = recipe.is_saved_by_user === true;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: recipe.title,
          text: recipe.description,
          url: window.location.href,
        });
        return;
      }

      await navigator.clipboard.writeText(window.location.href);
      alert("Recipe link copied successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.topActions}>
      <div className="flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 shadow-xs">
        <Button
          variant="ghost"
          size="icon"
          disabled={toggleLike.isPending}
          onClick={() => toggleLike.mutate()}
          aria-label={isLiked ? "Remove like" : "Like recipe"}
          className="h-8 w-8 rounded-full hover:bg-transparent"
        >
          <Heart
            size={18}
            className={isLiked ? "fill-red-500 text-red-500" : "text-muted-foreground"}
          />
        </Button>
        <span className="pr-1 text-xs font-bold text-foreground">
          {recipe.likes_count ?? 0}
        </span>
      </div>

      <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 shadow-xs backdrop-blur-sm">
        <Button
          size="icon"
          variant="ghost"
          disabled={toggleSave.isPending}
          onClick={() => toggleSave.mutate()}
          aria-label={isSaved ? "Remove saved recipe" : "Save recipe"}
          className="h-8 w-8 rounded-full text-white hover:bg-white/15 hover:text-white"
        >
          <Bookmark
            size={18}
            className={isSaved ? "fill-amber-500 text-amber-500" : "fill-transparent text-white"}
          />
        </Button>
        <span className="pr-1 text-xs font-bold text-white">
          {recipe.saves_count ?? 0}
        </span>
      </div>

      <Button
        size="icon"
        variant="secondary"
        onClick={handleShare}
        className={styles.actionButton}
        aria-label="Share recipe"
      >
        <Share2 size={18} />
      </Button>
    </div>
  );
}
