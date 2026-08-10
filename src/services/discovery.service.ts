import { supabase } from "@/lib/supabsae.config";

export const DISCOVERY_TAG_GROUPS = {
  seasonal: ["Summer", "Spring", "Autumn", "Winter", "All Season"],
  comfortFood: ["Comfort-Food", "Comfort Food"],
  onePot: ["One-pot", "One-Pot", "One Pot"],
} as const;

export type DiscoveryTagGroup = keyof typeof DISCOVERY_TAG_GROUPS;

const DISCOVERY_RECIPE_SELECT = "*, users(name, profilePic)";

function mapDiscoveryRecipe<T extends Record<string, unknown>>(recipe: T) {
  const users = recipe.users as { name?: string; profilePic?: string } | null | undefined;

  return {
    ...recipe,
    creatorName: users?.name || "Community Chef",
    creatorAvatar: users?.profilePic || "/users/avatar-placeholder.svg",
  };
}

export interface FetchRecipesParams {
  pageParam?: number;
  limit?: number;
  searchQuery?: string;
  cuisine?: string;
  maxPrepTime?: number | null;
  difficulty?: string;
  signal?: AbortSignal;
}

// 1. Infinite Paginated Search & Multi-field Filter Fetcher (ONLY PUBLISHED)
export const fetchInfiniteRecipes = async ({
  pageParam = 1,
  limit = 8,
  searchQuery = "",
  cuisine = "All Cuisines",
  maxPrepTime = null,
  difficulty = "All levels",
}: FetchRecipesParams) => {
  const from = (pageParam - 1) * limit;
  const to = from + limit - 1;

  // 🔒 Privacy Filter: Only fetch Published recipes (Exclude Drafts)
  let query = supabase
    .from("recipes")
    .select(DISCOVERY_RECIPE_SELECT, { count: "exact" })
    .eq("publishing_status", "published");

  // 🔍 Search Filter Across Title, Description, Cuisine & Category
  if (searchQuery.trim()) {
    const term = `%${searchQuery.trim()}%`;
    query = query.or(
      `title.ilike.${term},description.ilike.${term},cuisine_type.ilike.${term},category.ilike.${term}`
    );
  }

  // 🍝 Cuisine Filter (Case-insensitive matching)
  if (cuisine && cuisine !== "All Cuisines") {
    const trimmedCuisine = cuisine.trim();
    query = query.or(
      `cuisine_type.ilike.%${trimmedCuisine}%,category.ilike.%${trimmedCuisine}%`
    );
  }

  // 🎯 Difficulty Filter
  if (difficulty && difficulty !== "All levels") {
    query = query.ilike("difficulty", difficulty.trim());
  }

  // ⏱️ Strictly ONLY Cook Time Filtering Logic (Database Level)
  if (maxPrepTime && Number(maxPrepTime) > 0) {
    const limitMin = Number(maxPrepTime);
    query = query.lte("cook_time_min", limitMin);
  }

  const { data, error } = await query
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) {
    console.error("Fetch Infinite Recipes Error:", error.message);
    throw new Error(error.message);
  }

  // 🎯 Double Safety Filter: Ignore prep_time completely and check only cook_time
  if (maxPrepTime && Number(maxPrepTime) > 0 && data) {
    const limitMin = Number(maxPrepTime);
    return data.filter((recipe: any) => {
      const cookTime = Number(
        recipe.cook_time_min ?? recipe.cook_time ?? recipe.cooking_time ?? 0
      );
      return cookTime > 0 && cookTime <= limitMin;
    }).map(mapDiscoveryRecipe);
  }

  return (data || []).map(mapDiscoveryRecipe);
};

function normalizeTag(tag: string) {
  return tag.trim().toLowerCase();
}

export function recipeHasAnyTag(
  recipe: { tags?: string[] | null },
  candidates: readonly string[]
): boolean {
  if (!recipe.tags?.length) return false;

  const recipeTags = recipe.tags.map(normalizeTag);
  const targetTags = candidates.map(normalizeTag);

  return recipeTags.some((tag) => targetTags.includes(tag));
}

export async function fetchRecipesByTagGroup(
  group: DiscoveryTagGroup,
  limit = 4
) {
  const tags = [...DISCOVERY_TAG_GROUPS[group]];

  const { data, error } = await supabase
    .from("recipes")
    .select(DISCOVERY_RECIPE_SELECT)
    .eq("publishing_status", "published")
    .overlaps("tags", tags)
    .order("created_at", { ascending: false })
    .limit(limit * 2);

  if (error) {
    console.error(`Fetch ${group} recipes error:`, error.message);
    throw new Error(error.message);
  }

  return (data || [])
    .filter((recipe) => recipeHasAnyTag(recipe, tags))
    .map(mapDiscoveryRecipe)
    .slice(0, limit);
}

// 2. Featured Recipes Fetcher (ONLY PUBLISHED + is_featured)
export const fetchFeaturedRecipes = async () => {
  const { data, error } = await supabase
    .from("recipes")
    .select(DISCOVERY_RECIPE_SELECT)
    .eq("publishing_status", "published")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) {
    console.error("Fetch Featured Recipes Error:", error.message);
    throw new Error(error.message);
  }

  return (data || []).map(mapDiscoveryRecipe);
};

// 3. Trending Recipes Fetcher (ONLY PUBLISHED)
export const fetchTrendingRecipes = async () => {
  const { data, error } = await supabase
    .from("recipes")
    .select("*")
    .eq("publishing_status", "published") // 🔒 Only Published
    .order("view_count", { ascending: false, nullsFirst: false })
    .limit(6);

  if (error) throw new Error(error.message);
  return data || [];
};

// 4. Atomic View Count Helper
export const incrementRecipeViews = async (recipeId: string) => {
  if (!recipeId) return;
  try {
    await supabase.rpc("increment_recipe_view", { recipe_id: recipeId });
  } catch (err) {
    console.error("Failed to increment views:", err);
  }
};
