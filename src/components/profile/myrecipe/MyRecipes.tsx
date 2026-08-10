"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Eye,
  Edit2,
  Trash2,
  Clock,
  Share2,
  Globe,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMyRecipes } from "@/hooks/useProfileQueries";
import { useAuthStore } from "@/store/useAuthStore";
import { supabase } from "@/lib/supabsae.config";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react"; // Only keeping local state for copy clipboard feedback if needed, otherwise pure Zustand/Query

export default function MyRecipes() {
   console.log("🔥 MyRecipes Component Rendered");
  const { user } = useAuthStore();
  const currentUserId = user?.id || "";
  const queryClient = useQueryClient();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { data: recipes = [], isLoading, deleteRecipe } = useMyRecipes(currentUserId);

    console.log("MyRecipes render:", recipes.length);
  console.log("Recipes:", recipes);
  // 1. One-way Publish Handler (Draft -> Published only)
  console.log("Recipes length:", recipes.length);
  const handlePublishRecipe = async (recipeId: string) => {
    try {
      const { error } = await supabase
        .from("recipes")
        .update({ publishing_status: "published" })
        .eq("id", recipeId);

      if (error) throw error;

      queryClient.invalidateQueries({ queryKey: ["my-recipes", currentUserId] });
    } catch (err) {
      console.error("Failed to publish recipe:", err);
    }
  };

  // 2. Delete Recipe Handler
  const handleDelete = (recipeId: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteRecipe(recipeId);
    }
  };

  // 3. Share Helpers
  const handleCopyLink = (recipeId: string) => {
    const link = `${window.location.origin}/recipe/${recipeId}`;
    navigator.clipboard.writeText(link);
    setCopiedId(recipeId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShareSocial = (platform: "whatsapp" | "twitter" | "facebook", recipeId: string, title: string) => {
    const link = `${window.location.origin}/recipe/${recipeId}`;
    if (platform === "whatsapp") {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out this recipe: ${title}\n${link}`)}`, "_blank");
    } else if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out this recipe: ${title}`)}&url=${encodeURIComponent(link)}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`, "_blank");
    }
  };

  if (isLoading && recipes.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground animate-pulse">
        Loading recipes...
      </div>
    );
  }

  // Summary Metrics
  const publishedCount = recipes.filter(
    (r: any) => r.publishing_status === "published" || r.status === "Published"
  ).length;
  const draftCount = recipes.length - publishedCount;
  const totalViews = recipes.reduce(
    (acc: number, r: any) => acc + Number(r.view_count || r.views_count || 0),
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">My Created Recipes</h2>
          <p className="text-sm text-muted-foreground">
            Manage your published recipes and ongoing drafts.
          </p>
        </div>
        <Link href="/recipe/create">
          <Button className="rounded-xl bg-[#173124] hover:bg-[#214534] dark:bg-[#C76D1F]">
            <Plus size={16} className="mr-1.5" /> Create New Recipe
          </Button>
        </Link>
      </div>

      {/* Tiny Stats Summary Bar */}
      <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl border bg-card text-card-foreground shadow-xs">
        <div className="text-center sm:text-left sm:px-2">
          <p className="text-xs text-muted-foreground">Published</p>
          <p className="text-lg font-bold text-emerald-600">{publishedCount}</p>
        </div>
        <div className="text-center sm:border-x sm:px-2">
          <p className="text-xs text-muted-foreground">Drafts</p>
          <p className="text-lg font-bold text-amber-500">{draftCount}</p>
        </div>
        <div className="text-center sm:text-right sm:px-2">
          <p className="text-xs text-muted-foreground">Total Views</p>
          <p className="text-lg font-bold">{totalViews}</p>
        </div>
      </div>

      {recipes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            You haven't created any recipes or drafts yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {recipes.map((item: any) => {
            const isPublished =
              item.publishing_status === "published" || item.status === "Published";

            const targetHref = isPublished
              ? `/recipe/${item.id}`
              : `/recipe/edit/${item.id}`;

            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-md"
              >
                <Link href={targetHref}>
                  <div className="relative h-44 w-full bg-muted cursor-pointer">
                    <Image
                      src={
                        item.image_url ||
                        "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=600&auto=format&fit=crop"
                      }
                      alt={item.title || "Recipe"}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3 left-3 rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                        isPublished
                          ? "bg-emerald-500 text-white"
                          : "bg-amber-500 text-white"
                      }`}
                    >
                      {isPublished ? "Published" : "Draft"}
                    </span>
                  </div>

                  <div className="p-4 space-y-2 cursor-pointer">
                    <h3 className="font-bold text-base line-clamp-1 group-hover:text-[#173124] dark:group-hover:text-amber-400 transition">
                      {item.title || "Untitled Recipe"}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock size={13} />{" "}
                        {item.cook_time_min || item.cook_time || item.prep_time || "15"} mins
                      </span>
                      {isPublished ? (
                        <span className="flex items-center gap-1">
                          <Eye size={13} /> {item.view_count || item.views_count || 0} Views
                        </span>
                      ) : (
                        <span className="italic text-amber-600 font-medium">
                          Draft Recipe
                        </span>
                      )}
                    </div>
                  </div>
                </Link>

                {/* Card Action Buttons */}
                <div className="flex items-center justify-between border-t border-border p-2 bg-muted/20 gap-1">
                  {/* Edit/Continue Button */}
                  <Link href={`/recipe/edit/${item.id}`}>
                    <Button variant="ghost" size="sm" className="h-8 rounded-lg gap-1 text-xs">
                      <Edit2 size={13} /> {isPublished ? "Edit" : "Continue"}
                    </Button>
                  </Link>

                  {/* Publish Button (Only shows for Drafts) */}
                  {!isPublished && (
                    <Button
                      onClick={() => handlePublishRecipe(item.id)}
                      variant="ghost"
                      size="sm"
                      className="h-8 rounded-lg text-xs gap-1 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                    >
                      <Globe size={13} />
                      <span>Publish</span>
                    </Button>
                  )}

                  {/* Share Menu (Only shows for Published recipes) */}
                  {isPublished && (
                    <DropdownMenu>
                      <DropdownMenuTrigger className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg hover:bg-accent">
                        <Share2 size={13} />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40 rounded-xl">
                        <DropdownMenuItem
                          onClick={() => handleCopyLink(item.id)}
                          className="cursor-pointer text-xs gap-2"
                        >
                          {copiedId === item.id ? (
                            <Check size={13} className="text-emerald-500" />
                          ) : (
                            <Copy size={13} />
                          )}
                          {copiedId === item.id ? "Copied!" : "Copy Link"}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleShareSocial("whatsapp", item.id, item.title)}
                          className="cursor-pointer text-xs gap-2"
                        >
                          WhatsApp
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleShareSocial("twitter", item.id, item.title)}
                          className="cursor-pointer text-xs gap-2"
                        >
                          Twitter / X
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleShareSocial("facebook", item.id, item.title)}
                          className="cursor-pointer text-xs gap-2"
                        >
                          Facebook
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}

                  {/* Delete Button */}
                  <Button
                    onClick={() => handleDelete(item.id, item.title || "Untitled")}
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-lg text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                  >
                    <Trash2 size={13} />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}