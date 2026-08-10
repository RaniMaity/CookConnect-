"use client";

import React, { useState } from "react";
import { Star, Send, Loader2, LogIn, Lock, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabsae.config";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useGetRecipeById } from "@/hooks/useRecipes";
import { createRecipeReviewSupabaseFn } from "@/services/recipe.service";
import { useAuthStore } from "@/store/useAuthStore";

interface Review {
  id: string;
  recipe_id: string;
  user_id: string;
  user_name?: string;
  rating: number;
  comment: string;
  created_at: string;
}

export default function ReviewsSection({ recipeId }: { recipeId: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: recipe } = useGetRecipeById(recipeId);
  const authorId = recipe?.user_id;
  const { isAuthenticate, user } = useAuthStore();
  const currentUserId = user?.auth_user_id;

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);

  const { data: reviews = [] } = useQuery<Review[]>({
    queryKey: ["recipe-reviews", recipeId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("recipe_reviews")
        .select("*")
        .eq("recipe_id", recipeId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    },
    enabled: Boolean(recipeId),
  });

  const reviewMutation = useMutation({
    mutationFn: async ({ newRating, newComment }: { newRating: number; newComment: string }) => {
      if (!isAuthenticate || !currentUserId) throw new Error("Authentication required");
      if (authorId && currentUserId === authorId) {
        throw new Error("You cannot review your own recipe!");
      }

      const result = await createRecipeReviewSupabaseFn({
        recipeId,
        rating: newRating,
        comment: newComment.trim(),
      });

      if (!result.success) throw new Error(result.message);
    },
    onSuccess: () => {
      setComment("");
      queryClient.invalidateQueries({ queryKey: ["recipe-reviews", recipeId] });
      queryClient.invalidateQueries({ queryKey: ["recipe", recipeId] });
      queryClient.invalidateQueries({ queryKey: ["recipes"] });
      queryClient.invalidateQueries({ queryKey: ["explore-recipes"] });

      // Uncomment below to enable redirect:
      // router.push("/explore");
    },
    onError: (err: unknown) => {
      alert(err instanceof Error ? err.message : "Failed to post review");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticate || !currentUserId) {
      setShowLoginModal(true);
      return;
    }
    if (!comment.trim()) return;

    reviewMutation.mutate({ newRating: rating, newComment: comment });
  };

  const isOwner = Boolean(currentUserId && authorId && currentUserId === authorId);

  return (
    <section className="space-y-6 pt-6 border-t border-stone-200 dark:border-zinc-800">
      <h3 className="text-2xl font-bold text-stone-900 dark:text-white tracking-tight">
        Community Reviews & Feedback ({reviews.length})
      </h3>

      {isOwner ? (
        <div className="p-4 bg-orange-50 border border-orange-200 text-orange-800 rounded-2xl text-xs font-medium dark:bg-orange-950/30 dark:border-orange-900 dark:text-orange-300">
          💡 You are the author of this recipe. You cannot rate or review your own post.
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-stone-50 dark:bg-zinc-900/60 p-5 rounded-2xl space-y-3 border border-stone-200/80 dark:border-zinc-800"
        >
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-stone-700 dark:text-zinc-300">Rating:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => {
                    if (!isAuthenticate || !currentUserId) setShowLoginModal(true);
                    else setRating(star);
                  }}
                  className="text-amber-400 hover:scale-110 transition cursor-pointer"
                >
                  <Star size={18} fill={star <= rating ? "currentColor" : "none"} />
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={comment}
              onClick={() => (!isAuthenticate || !currentUserId) && setShowLoginModal(true)}
              onChange={(e) => setComment(e.target.value)}
              placeholder={
                isAuthenticate && currentUserId
                  ? "Write a comment or share your experience..."
                  : "Please log in to write a review..."
              }
              className="flex-1 bg-white dark:bg-zinc-950 border border-stone-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none dark:text-white"
            />
            <button
              type="submit"
              disabled={reviewMutation.isPending}
              className="bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {reviewMutation.isPending ? <Loader2 className="animate-spin" size={14} /> : <Send size={14} />} Post
            </button>
          </div>
        </form>
      )}

      {/* Review List */}
      <div className="space-y-3">
        {reviews.length === 0 ? (
          <p className="text-xs text-stone-500 dark:text-zinc-400">
            No reviews yet. Be the first to review!
          </p>
        ) : (
          reviews.map((r) => (
            <div
              key={r.id}
              className="p-4 border border-stone-200/80 dark:border-zinc-800 rounded-2xl space-y-1 bg-white dark:bg-zinc-900 shadow-xs"
            >
              <div className="flex justify-between items-center">
                <span className="font-bold text-sm text-stone-800 dark:text-zinc-200 capitalize">
                  {r.user_name || "User"}
                </span>
                <div className="flex text-amber-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      fill={star <= r.rating ? "currentColor" : "none"}
                      className={star <= r.rating ? "text-amber-400" : "text-stone-300 dark:text-zinc-700"}
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs text-stone-600 dark:text-zinc-400 leading-relaxed">{r.comment}</p>
            </div>
          ))
        )}
      </div>

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 p-6 shadow-2xl text-center space-y-4">
            <button
              type="button"
              onClick={() => setShowLoginModal(false)}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-600 transition"
            >
              <X size={18} />
            </button>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600">
              <Lock size={22} />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-bold">Authentication Required</h4>
              <p className="text-xs text-muted-foreground">You need to log in to rate or review.</p>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowLoginModal(false)}
                className="flex-1 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-amber-600 text-white text-xs font-bold cursor-pointer"
              >
                <LogIn size={14} /> Log In
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
