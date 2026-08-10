"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Edit, Trash2, Loader2, AlertTriangle } from "lucide-react";
import { supabase } from "@/lib/supabsae.config";
import { deleteRecipeSupabaseFn } from "@/services/recipe.service";

interface RecipeDetailActionsProps {
  recipeId: string;
  authorId: string;
  recipeTitle?: string;
}

export default function RecipeDetailActions({
  recipeId,
  authorId,
}: RecipeDetailActionsProps) {
  const router = useRouter();
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // 🟢 Securely fetch authenticated user on client mount
  useEffect(() => {
    const getUserSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (data?.session?.user) {
          setCurrentUserId(data.session.user.id);
        } else {
          const { data: userData } = await supabase.auth.getUser();
          if (userData?.user) {
            setCurrentUserId(userData.user.id);
          }
        }
      } catch (err) {
        console.error("Auth session error:", err);
      } finally {
        setIsChecking(false);
      }
    };

    getUserSession();
  }, []);

  // While checking auth, do not prematurely hide buttons
  if (isChecking) return null;

  // 🟢 Strict Ownership Match Check
  const isOwner = Boolean(currentUserId && authorId && currentUserId === authorId);

  if (!isOwner) return null;

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      const res = await deleteRecipeSupabaseFn(recipeId);

      if (!res.success) {
        throw new Error(res.message);
      }

      alert("Recipe deleted successfully!");
      router.push("/explore");
      router.refresh();
    } catch (err: any) {
      alert(err.message || "Failed to delete recipe");
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  return (
    <div className="flex items-center gap-2 mb-4">
      {/* Edit Button */}
      <button
        onClick={() => router.push(`/recipe/edit/${recipeId}`)}
        className="flex items-center gap-1.5 rounded-xl bg-muted/80 px-3.5 py-2 text-xs font-semibold text-foreground transition hover:bg-primary hover:text-primary-foreground cursor-pointer shadow-xs"
      >
        <Edit size={14} />
        <span>Edit</span>
      </button>

      {/* Delete Trigger Button */}
      <button
        onClick={() => setShowDeleteModal(true)}
        className="flex items-center gap-1.5 rounded-xl bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-500 hover:text-white cursor-pointer dark:bg-red-950/40 dark:text-red-400 shadow-xs"
      >
        <Trash2 size={14} />
        <span>Delete</span>
      </button>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 p-6 shadow-2xl text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-600">
              <AlertTriangle size={22} />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-bold text-foreground">Are you sure?</h4>
              <p className="text-xs text-muted-foreground">
                This action cannot be undone. This will permanently delete your recipe.
              </p>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDelete}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting && <Loader2 className="animate-spin" size={14} />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}