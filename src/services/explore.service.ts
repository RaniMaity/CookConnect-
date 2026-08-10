import { supabase } from "@/lib/supabsae.config";

export interface ExploreFilters {
  search?: string;
  cuisine?: string;
  category?: string;
  difficulty?: string;
  maxTime?: number;
  maxCalories?: number;
  highProtein?: boolean;
  minRating?: number;
  sortBy?: string;
  diet?: string;
}

export const CATEGORY_FILTER_OPTIONS = [
  { value: "all", label: "All Categories" },
  { value: "Main Course", label: "Main Course" },
  { value: "Breakfast", label: "Breakfast" },
  { value: "Snack", label: "Snack" },
  { value: "Dessert", label: "Dessert" },
  { value: "Soup", label: "Soup" },
  { value: "Salad", label: "Salad" },
  { value: "Beverage", label: "Beverage" },
] as const;

export const MEAL_SLOT_TO_CATEGORY: Record<string, string> = {
  Breakfast: "Breakfast",
  Lunch: "Main Course",
  Dinner: "Main Course",
  Snack: "Snack",
};

export function sortRecipesByMealSlotPriority<T extends { category?: string | null }>(
  recipes: T[],
  mealType?: string
): T[] {
  if (!mealType) return recipes;

  const priorityCategory = MEAL_SLOT_TO_CATEGORY[mealType];
  if (!priorityCategory) return recipes;

  const priority: T[] = [];
  const rest: T[] = [];

  recipes.forEach((recipe) => {
    const category = recipe.category?.trim().toLowerCase() || "";
    if (category === priorityCategory.toLowerCase()) {
      priority.push(recipe);
    } else {
      rest.push(recipe);
    }
  });

  return [...priority, ...rest];
}

export const CUISINE_FILTER_OPTIONS = [
  { value: "all", label: "All Cuisines" },
  { value: "American", label: "American" },
  { value: "Asian Fusion", label: "Asian Fusion" },
  { value: "Bengali / Indian", label: "Bengali / Indian" },
  { value: "Italian", label: "Italian" },
  { value: "Mexican", label: "Mexican" },
  { value: "Modern European", label: "Modern European" },
  { value: "Thai", label: "Thai" },
] as const;

export const TIME_FILTER_OPTIONS = [
  { value: "all", label: "Any Time" },
  { value: "15", label: "Under 15 mins" },
  { value: "30", label: "Under 30 mins" },
  { value: "60", label: "Under 60 mins" },
] as const;

export const DIFFICULTY_FILTER_OPTIONS = [
  { value: "all", label: "All levels" },
  { value: "Easy", label: "Easy" },
  { value: "Medium", label: "Medium" },
  { value: "Hard", label: "Hard" },
] as const;

export const DIET_FILTER_OPTIONS = [
  { value: "all", label: "No Restriction" },
  { value: "keto", label: "Keto / Low-Carb" },
  { value: "vegan", label: "Vegan" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "gluten-free", label: "Gluten-Free" },
  { value: "dairy-free", label: "Dairy-Free" },
] as const;

const DIET_TAG_MATCHERS: Record<string, string[]> = {
  keto: ["keto", "low-carb", "low carb"],
  vegan: ["vegan"],
  vegetarian: ["vegetarian", "vegan"],
  "gluten-free": ["gluten-free", "gluten free"],
  "dairy-free": ["dairy-free", "dairy free"],
};

const normalizeRecipeTags = (tags: unknown): string[] => {
  if (!tags) return [];
  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).toLowerCase().trim()).filter(Boolean);
  }
  if (typeof tags === "string") {
    try {
      const parsed = JSON.parse(tags);
      if (Array.isArray(parsed)) {
        return parsed.map((tag) => String(tag).toLowerCase().trim()).filter(Boolean);
      }
    } catch {
      return tags
        .split(",")
        .map((tag) => tag.toLowerCase().trim())
        .filter(Boolean);
    }
  }
  return [];
};

export const recipeMatchesDietFilter = (
  recipe: { tags?: unknown },
  diet?: string
): boolean => {
  if (!diet || diet === "all") return true;

  const matchers = DIET_TAG_MATCHERS[diet];
  if (!matchers?.length) return true;

  const recipeTags = normalizeRecipeTags(recipe.tags);
  return recipeTags.some((tag) =>
    matchers.some((matcher) => tag.includes(matcher) || matcher.includes(tag))
  );
};

export type ExploreFilterParams = ExploreFilters;

// 🟢 Atomic View Count Increment Helper
export const incrementRecipeViews = async (recipeId: string) => {
  if (!recipeId) return;
  try {
    await supabase.rpc("increment_recipe_view", { recipe_id: recipeId });
  } catch (err) {
    console.error("Failed to increment views:", err);
  }
};

// 🟢 1. Home Page Dynamic Trending Algorithm Fetcher
export const getDynamicTrendingRecipesSupabaseFn = async () => {
  try {
    const { data: recipes, error } = await supabase
      .from("recipes")
      .select("*")
      .eq("publishing_status", "published")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error || !recipes) {
      console.error("Fetch Trending Recipes Error:", error?.message);
      return [];
    }

    const { data: users } = await supabase
      .from("users")
      .select("id, auth_user_id, name, email");

    const now = Date.now();

    const scoredRecipes = recipes.map((recipe) => {
      const views = Number(recipe.view_count || 0);
      const likes = Number(recipe.likes_count || 0);
      const comments = Number(recipe.comments_count || 0);
      const saves = Number(recipe.saves_count || 0);
      const rating = Number(recipe.rating || 0);

      // Freshness Decay Bonus (30 days decay bonus with 0.5 factor)
      const recipeCreatedAt = recipe.created_at
        ? new Date(recipe.created_at).getTime()
        : now;
      const ageInDays = (now - recipeCreatedAt) / (1000 * 60 * 60 * 24);
      const freshnessBonus = Math.max(0, (30 - ageInDays) * 0.5);

      // Balanced Weight Allocation Algorithm
      const trendingScore =
        views * 1 +
        likes * 4 +
        comments * 3 +
        saves * 6 +
        rating * 8 +
        freshnessBonus;

      const matchedUser = users?.find(
        (u) => u.id === recipe.user_id || u.auth_user_id === recipe.user_id
      );

      const creatorName =
        matchedUser?.name?.trim() ||
        matchedUser?.email?.split("@")[0] ||
        recipe.chef_name ||
        "Community Chef";

      return {
        ...recipe,
        creatorName,
        trendingScore,
        view_count: views,
        computedRating: rating > 0 ? rating.toFixed(1) : "New",
        cookTimeDisplay: `${recipe.cook_time_min || recipe.prep_time_min || 15} mins`,
      };
    });

    // Sort by Highest Trending Score DESC
    scoredRecipes.sort((a, b) => b.trendingScore - a.trendingScore);

    return scoredRecipes.slice(0, 8); // Top 8 Trending Recipes
  } catch (err) {
    console.error("Trending Recipes Exception:", err);
    return [];
  }
};

// 🟢 2. Top Rated Recipes Fetcher (Limit 6)
export const getTopRatedRecipesSupabaseFn = async () => {
  try {
    const { data: recipes, error } = await supabase
      .from("recipes")
      .select("*")
      .eq("publishing_status", "published")
      .order("rating", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(6);

    if (error || !recipes) {
      console.error("Top Rated Recipes Error:", error?.message);
      return [];
    }

    const { data: users } = await supabase
      .from("users")
      .select("id, auth_user_id, name, email");

    return recipes.map((recipe) => {
      const matchedUser = users?.find(
        (u) => u.id === recipe.user_id || u.auth_user_id === recipe.user_id
      );

      const creatorName =
        matchedUser?.name?.trim() ||
        matchedUser?.email?.split("@")[0] ||
        recipe.chef_name ||
        "Community Chef";

      const ratingVal = Number(recipe.rating || 0);

      return {
        ...recipe,
        creatorName,
        view_count: Number(recipe.view_count || 0),
        computedRating: ratingVal > 0 ? ratingVal.toFixed(1) : "New",
      };
    });
  } catch (err) {
    console.error("Failed to fetch top rated recipes:", err);
    return [];
  }
};

// 🟢 3. Main Explore Recipes Fetcher with Dynamic Rating, Views & Reviews Sync
export const fetchExploreRecipesSupabaseFn = async ({
  pageParam = 1,
  limit = 8,
  filters = {},
}: {
  pageParam?: number;
  limit?: number;
  filters?: ExploreFilters;
}) => {
  let query = supabase
    .from("recipes")
    .select("*, recipe_reviews(rating)")
    .eq("publishing_status", "published");

  if (filters?.cuisine && filters.cuisine !== "all" && filters.cuisine.trim() !== "") {
    query = query.ilike("cuisine_type", `%${filters.cuisine}%`);
  }

  if (filters?.difficulty && filters.difficulty !== "all" && filters.difficulty.trim() !== "") {
    query = query.ilike("difficulty", filters.difficulty);
  }

  if (filters?.category && filters.category !== "all" && filters.category.trim() !== "") {
    query = query.eq("category", filters.category);
  }

  if (filters?.maxTime && Number(filters.maxTime) > 0) {
    query = query.lte("cook_time_min", Number(filters.maxTime));
  }

  let { data, error } = await query;

  if (error || !data) {
    console.error("Recipes Fetch Error:", error);
    const { data: fallbackData } = await supabase
      .from("recipes")
      .select("*, recipe_reviews(rating)")
      .eq("publishing_status", "published");
    data = fallbackData || [];
  }

  const { data: allUsers } = await supabase
    .from("users")
    .select("id, auth_user_id, name, email");

  let recipesList = Array.isArray(data) ? data : [];

  recipesList = recipesList.map((recipe) => {
    const matchedUser = allUsers?.find(
      (u) => u.id === recipe.user_id || u.auth_user_id === recipe.user_id
    );

    const resolvedCreatorName =
      matchedUser?.name?.trim() ||
      matchedUser?.email?.split("@")[0] ||
      recipe.chef_name ||
      "Community Chef";

    const reviews = recipe.recipe_reviews || [];
    let avgRating: number | string = "New";

    if (reviews.length > 0) {
      const sum = reviews.reduce((acc: number, curr: any) => acc + Number(curr.rating || 0), 0);
      avgRating = (sum / reviews.length).toFixed(1);
    } else if (recipe.rating && Number(recipe.rating) > 0) {
      avgRating = Number(recipe.rating).toFixed(1);
    }

    return {
      ...recipe,
      creatorName: resolvedCreatorName,
      creatorAvatar: "/users/avatar-placeholder.svg",
      computedRating: avgRating,
      view_count: Number(recipe.view_count || 0), // 👈 View count included
      comments_count: reviews.length || recipe.comments_count || 0,
    };
  });

  // Search Filter
  if (filters?.search && filters.search.trim() !== "") {
    const searchKey = filters.search.trim().toLowerCase();

    recipesList = recipesList.filter((recipe) => {
      const titleMatch = recipe.title?.toLowerCase().includes(searchKey);
      const cuisineMatch = recipe.cuisine_type?.toLowerCase().includes(searchKey);
      const descMatch = recipe.description?.toLowerCase().includes(searchKey);
      const creatorMatch = recipe.creatorName?.toLowerCase().includes(searchKey);
      const ingStr = JSON.stringify(recipe.ingredients || "").toLowerCase();

      return titleMatch || cuisineMatch || descMatch || creatorMatch || ingStr.includes(searchKey);
    });
  }

  // Diet Filter (recipe tags)
  if (filters?.diet && filters.diet !== "all") {
    recipesList = recipesList.filter((recipe) =>
      recipeMatchesDietFilter(recipe, filters.diet)
    );
  }

  // Min Rating Filter
  if (filters?.minRating && Number(filters.minRating) > 0) {
    recipesList = recipesList.filter((r) => {
      if (r.computedRating === "New") return false;
      return Number(r.computedRating) >= Number(filters.minRating);
    });
  }

  // Sorting Logic
  recipesList.sort((a, b) => {
    if (filters?.sortBy === "oldest") {
      return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
    } else if (filters?.sortBy === "calories_low") {
      return Number(a.calories || 0) - Number(b.calories || 0);
    } else if (filters?.sortBy === "calories_high") {
      return Number(b.calories || 0) - Number(a.calories || 0);
    } else if (filters?.sortBy === "rating") {
      const rA = a.computedRating === "New" ? 0 : Number(a.computedRating);
      const rB = b.computedRating === "New" ? 0 : Number(b.computedRating);
      return rB - rA;
    } else {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });

  const from = (pageParam - 1) * limit;
  return recipesList.slice(from, from + limit);
};
