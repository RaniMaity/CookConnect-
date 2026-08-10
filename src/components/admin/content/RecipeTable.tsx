"use client";

import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { ChevronLeft, ChevronRight, Trash2, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  useDeleteRecipe,
  useToggleFeaturedRecipe,
} from "@/hooks/useAdminRecipes";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface RecipeTableProps {
  recipes: any[];
  totalRecipes: number;
  page: number;
  limit: number;
  isLoading: boolean;
  isError: boolean;
  setPrev: () => void;
  setNext: () => void;
}

export default function RecipeTable({
  recipes = [],
  totalRecipes = 0,
  page = 1,
  limit = 10,
  isLoading = false,
  isError = false,
  setPrev,
  setNext,
}: RecipeTableProps) {
  const totalPages = Math.ceil(totalRecipes / limit);
  const deleteMutation = useDeleteRecipe();
  const featureMutation = useToggleFeaturedRecipe();

  const handleToggleFeature = (recipe: any, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextState = !recipe.is_featured;

    if (nextState && recipe.publishing_status?.toLowerCase() !== "published") {
      toast.error("Only published recipes can be featured!");
      return;
    }

    featureMutation.mutate(
      {
        recipeId: recipe.id,
        isFeatured: nextState,
        publishingStatus: recipe.publishing_status,
      },
      {
        onSuccess: () => {
          toast.success(
            nextState ? "Added to Featured Discovery Hub" : "Removed from Featured"
          );
        },
        onError: (err: any) => {
          toast.error(err.message || "Failed to update feature status");
        },
      }
    );
  };

  const handleDelete = (recipeId: string | number, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteMutation.mutate(recipeId, {
        onSuccess: () => {
          toast.success("Recipe deleted successfully");
        },
        onError: (err: any) => {
          toast.error(err.message || "Failed to delete recipe");
        },
      });
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-border bg-card p-12 text-center text-muted-foreground">
        Loading recipes...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-12 text-center text-red-600">
        Failed to load recipes.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-border/70 bg-card shadow-sm">
      <div className="border-b border-border/70 px-6 py-5">
        <h2 className="text-lg font-semibold text-[#173124]">Platform Recipes</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Review user recipes, toggle Discovery Hub featured items, and remove inappropriate content.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-muted/50">
            <tr className="border-b border-border">
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Recipe Details
              </th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Author
              </th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Status
              </th>
              <th className="px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Featured Toggle
              </th>
              <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {recipes.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-16 text-center text-muted-foreground">
                  No recipes found.
                </td>
              </tr>
            ) : (
              recipes.map((recipe) => {
                const author = recipe.users;
                const isFeatured = recipe.is_featured === true;
                const isPublished = recipe.publishing_status?.toLowerCase() === "published";

                return (
                  <tr key={recipe.id} className="border-b border-border/70 hover:bg-accent/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-muted">
                          <Image
                            src={recipe.image_url || "/images/recipe-placeholder.svg"}
                            alt={recipe.title || "Recipe"}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-foreground line-clamp-1">
                            {recipe.title || "Untitled"}
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            {recipe.created_at ? format(new Date(recipe.created_at), "dd MMM yyyy") : "N/A"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-foreground font-medium">
                      {author?.name || "Unknown Author"}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                          isPublished
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                        )}
                      >
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            isPublished ? "bg-emerald-600" : "bg-amber-500"
                          )}
                        />
                        {recipe.publishing_status || "Draft"}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center justify-center">
                        <button
                          type="button"
                          onClick={(e) => handleToggleFeature(recipe, e)}
                          disabled={featureMutation.isPending}
                          className={cn(
                            "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                            isFeatured ? "bg-[#173124]" : "bg-gray-300 dark:bg-gray-700",
                            featureMutation.isPending && "opacity-50 cursor-not-allowed"
                          )}
                        >
                          <span
                            className={cn(
                              "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out",
                              isFeatured ? "translate-x-5" : "translate-x-0"
                            )}
                          />
                        </button>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/recipe/${recipe.id}`}
                          target="_blank"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card hover:bg-accent cursor-pointer"
                          title="View Recipe Details"
                        >
                          <Eye size={15} className="text-muted-foreground" />
                        </Link>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => handleDelete(recipe.id, recipe.title, e)}
                          disabled={deleteMutation.isPending}
                          className="h-8 w-8 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                          title="Delete Recipe"
                        >
                          <Trash2 size={15} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-card px-6 py-4">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{(page - 1) * limit + 1}</span> to{" "}
          <span className="font-medium text-foreground">{Math.min(page * limit, totalRecipes)}</span> of{" "}
          <span className="font-medium text-foreground">{totalRecipes}</span> recipes
        </p>

        <div className="flex items-center gap-1">
          <button
            disabled={page <= 1}
            onClick={setPrev}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-accent disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="px-3 text-sm font-medium text-muted-foreground">
            Page {page} of {Math.max(totalPages, 1)}
          </span>
          <button
            disabled={page >= totalPages || totalPages === 0}
            onClick={setNext}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-accent disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
