"use client";

import ContentToolbar from "@/components/admin/content/ContentToolbar";
import RecipeTable from "@/components/admin/content/RecipeTable";
import CommentTable from "@/components/admin/content/CommentTable";
import { AdminPage } from "@/components/admin/common/AdminShell";
import { useAdminRecipes } from "@/hooks/useAdminRecipes";
import { useAdminComments } from "@/hooks/useAdminComments";
import { useAdminContentStore } from "@/store/admin/useAdminContentStore";

export default function ContentManagementPage() {
  const {
    recipePage,
    recipeLimit,
    recipeSearch,
    recipeStatus,
    recipeSort,
    commentPage,
    commentLimit,
    setRecipePrev,
    setRecipeNext,
    setCommentPrev,
    setCommentNext,
  } = useAdminContentStore();

  const {
    data: recipeData,
    isLoading: recipeLoading,
    isError: recipeError,
  } = useAdminRecipes({
    page: recipePage,
    limit: recipeLimit,
    search: recipeSearch,
    status: recipeStatus,
    sort: recipeSort,
  });

  const {
    data: commentData,
    isLoading: commentLoading,
    isError: commentError,
  } = useAdminComments({
    page: commentPage,
    limit: commentLimit,
  });

  return (
    <AdminPage>
      <ContentToolbar />

      <RecipeTable
        recipes={recipeData?.recipes ?? []}
        totalRecipes={recipeData?.total ?? 0}
        page={recipePage}
        limit={recipeLimit}
        isLoading={recipeLoading}
        isError={recipeError}
        setPrev={setRecipePrev}
        setNext={setRecipeNext}
      />

      <CommentTable
        comments={commentData?.comments ?? []}
        totalComments={commentData?.total ?? 0}
        page={commentPage}
        limit={commentLimit}
        isLoading={commentLoading}
        isError={commentError}
        setPrev={setCommentPrev}
        setNext={setCommentNext}
      />
    </AdminPage>
  );
}
