"use client";

import { BookOpen, Search } from "lucide-react";

import { adminCardClass } from "@/components/admin/common/AdminShell";
import { useAdminContentStore } from "@/store/admin/useAdminContentStore";

const fieldClass =
  "h-10 w-full rounded-xl border border-border bg-card px-3 text-xs font-medium text-foreground outline-none cursor-pointer";

export default function ContentToolbar() {
  const {
    recipeSearch,
    recipeStatus,
    recipeSort,
    recipeLimit,
    setRecipeSearch,
    setRecipeStatus,
    setRecipeSort,
    setRecipeLimit,
  } = useAdminContentStore();

  return (
    <section className={`${adminCardClass} p-6`}>
      <div className="flex flex-col gap-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <BookOpen size={13} />
            Content Moderation
          </div>
          <h1 className="mt-3 text-[28px] font-bold tracking-tight text-foreground">
            Manage recipes & comments
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review user-published recipes, manage Discovery Hub features, and moderate comments.
          </p>
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,2fr)]">
          <div className="rounded-3xl border border-border bg-muted/30 p-4">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Search Recipe
            </label>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-2.5 shadow-sm">
              <Search size={18} className="text-muted-foreground" />
              <input
                type="text"
                value={recipeSearch}
                onChange={(e) => setRecipeSearch(e.target.value)}
                placeholder="Search by recipe title..."
                className="w-full border-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="rounded-3xl border border-border bg-muted/30 p-4">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Status
              </span>
              <select value={recipeStatus} onChange={(e) => setRecipeStatus(e.target.value)} className={fieldClass}>
                <option value="ALL">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </label>

            <label className="rounded-3xl border border-border bg-muted/30 p-4">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Sort By
              </span>
              <select value={recipeSort} onChange={(e) => setRecipeSort(e.target.value)} className={fieldClass}>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
            </label>

            <label className="rounded-3xl border border-border bg-muted/30 p-4">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Rows
              </span>
              <select
                value={recipeLimit}
                onChange={(e) => setRecipeLimit(Number(e.target.value))}
                className={fieldClass}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
