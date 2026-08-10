import { supabase } from "@/lib/supabsae.config";

interface GetAdminRecipesParams {
  page: number;
  limit: number;
  search: string;
  status: string;
  sort: string;
}

export const getAdminRecipesSupabaseFn = async ({
  page,
  limit,
  search,
  status,
  sort,
}: GetAdminRecipesParams) => {
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from("recipes")
    .select(
      "id, title, description, image_url, publishing_status, is_featured, created_at, user_id, users(name, profilePic)",
      { count: "exact" }
    );

  if (search && search.trim()) {
    query = query.ilike("title", `%${search.trim()}%`);
  }

  if (status && status !== "ALL") {
    query = query.eq("publishing_status", status.toLowerCase());
  }

  if (sort === "oldest") {
    query = query.order("created_at", { ascending: true });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data, count, error } = await query.range(from, to);

  if (error) throw error;

  return {
    recipes: data ?? [],
    total: count ?? 0,
  };
};

// 🟢 Toggle Featured Status (Rule: Only Published recipes can be featured)
export const toggleFeaturedRecipeSupabaseFn = async ({
  recipeId,
  isFeatured,
  publishingStatus,
}: {
  recipeId: string | number;
  isFeatured: boolean;
  publishingStatus: string;
}) => {
  if (isFeatured && publishingStatus?.toLowerCase() !== "published") {
    throw new Error("Only published recipes can be featured!");
  }

  const { error } = await supabase
    .from("recipes")
    .update({ is_featured: isFeatured })
    .eq("id", recipeId);

  if (error) throw error;
  return { recipeId, isFeatured };
};

export const deleteRecipeSupabaseFn = async (recipeId: string | number) => {
  const { error } = await supabase.from("recipes").delete().eq("id", recipeId);
  if (error) throw error;
  return recipeId;
};