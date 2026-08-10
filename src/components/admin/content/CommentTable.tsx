"use client";

import { format } from "date-fns";
import { ChevronLeft, ChevronRight, Trash2, Star } from "lucide-react";
import { useDeleteComment } from "@/hooks/useAdminComments";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface CommentTableProps {
  comments: any[];
  totalComments: number;
  page: number;
  limit: number;
  isLoading: boolean;
  isError: boolean;
  setPrev: () => void;
  setNext: () => void;
}

export default function CommentTable({
  comments = [],
  totalComments = 0,
  page = 1,
  limit = 10,
  isLoading = false,
  isError = false,
  setPrev,
  setNext,
}: CommentTableProps) {
  const totalPages = Math.ceil(totalComments / limit);
  const deleteMutation = useDeleteComment();

  const handleDelete = (commentId: string | number) => {
    if (confirm("Are you sure you want to delete this comment?")) {
      deleteMutation.mutate(commentId, {
        onSuccess: () => {
          toast.success("Comment deleted successfully");
        },
        onError: (err: any) => {
          toast.error(err.message || "Failed to delete comment");
        },
      });
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-border bg-card p-12 text-center text-muted-foreground">
        Loading comments...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-12 text-center text-red-600">
        Failed to load comments. Check console for error details.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-border/70 bg-card shadow-sm mt-8">
      <div className="border-b border-border/70 px-6 py-5">
        <h2 className="text-lg font-semibold text-[#173124]">Recipe Comments & Reviews</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Moderate user reviews and comments across all recipes.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead className="bg-muted/50">
            <tr className="border-b border-border">
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Review Info (Debug)
              </th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Rating
              </th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Comment
              </th>
              <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Date
              </th>
              <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {comments.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-16 text-center text-muted-foreground">
                  No comments found.
                </td>
              </tr>
            ) : (
              comments.map((item) => (
                <tr key={item.id} className="border-b border-border/70 hover:bg-accent/40">
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <h4 className="text-sm font-semibold text-foreground">
                        Recipe ID: {item.recipe_id}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        User ID: {item.user_id}
                      </p>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-amber-500 font-semibold text-xs">
                      <Star size={14} className="fill-current" />
                      {item.rating} / 5
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-muted-foreground max-w-xs truncate">
                    {item.comment || "No comment text"}
                  </td>

                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {item.created_at
                      ? format(new Date(item.created_at), "dd MMM yyyy")
                      : "N/A"}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(item.id)}
                      disabled={deleteMutation.isPending}
                      className="h-8 w-8 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-card px-6 py-4">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{(page - 1) * limit + 1}</span> to{" "}
          <span className="font-medium text-foreground">{Math.min(page * limit, totalComments)}</span> of{" "}
          <span className="font-medium text-foreground">{totalComments}</span> comments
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