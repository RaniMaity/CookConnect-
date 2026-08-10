"use client";

import Image from "next/image";
import { Star, Eye, Heart, Bookmark, MessageSquare } from "lucide-react";

import { adminCardClass } from "@/components/admin/common/AdminShell";

interface TopRecipesTableProps {
  recipes: Array<{
    id: string;
    title: string;
    image?: string;
    views: number;
    likes: number;
    bookmarks: number;
    comments: number;
    rating: number | string;
  }>;
}

export default function TopRecipesTable({ recipes }: TopRecipesTableProps) {
  return (
    <div className={`${adminCardClass} overflow-hidden`}>
      <div className="border-b border-border/70 px-6 py-5">
        <h3 className="text-base font-semibold text-foreground">Top Performing Recipes</h3>
        <p className="mt-1 text-xs text-muted-foreground">Ranked by user engagement and total views.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-muted/50">
            <tr className="border-b border-border">
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recipe</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Views</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Likes</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Bookmarks</th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Comments</th>
              <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Rating</th>
            </tr>
          </thead>
          <tbody>
            {recipes.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-sm text-muted-foreground">
                  No recipes found.
                </td>
              </tr>
            ) : (
              recipes.map((recipe) => (
                <tr key={recipe.id} className="border-b border-border/70 hover:bg-accent/40">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-muted">
                        <Image
                          src={recipe.image || "/images/recipe-placeholder.svg"}
                          alt={recipe.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <h4 className="line-clamp-1 text-sm font-semibold text-foreground">{recipe.title}</h4>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Eye size={14} /> {recipe.views}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Heart size={14} className="text-red-400" /> {recipe.likes}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Bookmark size={14} className="text-emerald-400" /> {recipe.bookmarks}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <MessageSquare size={14} className="text-indigo-400" /> {recipe.comments}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
                      <Star size={13} className="fill-current" /> {recipe.rating}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
