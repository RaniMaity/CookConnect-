import { supabase } from "@/lib/supabsae.config";

interface GetAdminCommentsParams {
  page: number;
  limit: number;
}

export const getAdminCommentsSupabaseFn = async ({
  page,
  limit,
}: GetAdminCommentsParams) => {
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  // Step 1: Temporary isolate by fetching raw reviews without joins
  const { data, count, error } = await supabase
    .from("recipe_reviews")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  console.log("DEBUG DATA:", data);
  console.log("DEBUG ERROR:", error);

  if (error) throw error;

  return {
    comments: data ?? [],
    total: count ?? 0,
  };
};

export const deleteCommentSupabaseFn = async (commentId: string | number) => {
  const { error } = await supabase
    .from("recipe_reviews")
    .delete()
    .eq("id", commentId);

  if (error) throw error;
  return commentId;
};