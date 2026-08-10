import { supabase } from "@/lib/supabsae.config";
import { restoreSupabaseSession } from "@/api/api-function/auth.function";

export type RecipeCreator = {
  name: string | null;
  email: string | null;
  profilePic: string | null;
};

export type SavedRecipe = Record<string, unknown> & {
  id: string;
  title?: string | null;
  image_url?: string | null;
  cook_time_min?: number | null;
  cook_time?: number | null;
  difficulty?: string | null;
  rating?: number | null;
  likes_count?: number | null;
  saves_count?: number | null;
  users?: RecipeCreator | null;
  bookmark_id: string;
  bookmarked_at: string;
  is_saved_by_user: true;
};

export type LikedRecipe = Record<string, unknown> & {
  id: string;
  title?: string | null;
  image_url?: string | null;
  cook_time_min?: number | null;
  cook_time?: number | null;
  difficulty?: string | null;
  rating?: number | null;
  likes_count?: number | null;
  saves_count?: number | null;
  users?: RecipeCreator | null;
  like_id: string;
  liked_at: string;
  is_liked_by_user: true;
};

// 1. Fetch User Profile
export const fetchUserProfile = async (authOrTableUserId: string) => {
  if (!authOrTableUserId) return null;

  const { data, error } = await supabase
    .from("users")
    .select("*")
    .or(`id.eq.${authOrTableUserId},auth_user_id.eq.${authOrTableUserId}`)
    .maybeSingle();

  if (error) throw error;
  return data;
};

// 2. Update User Profile
export const updateProfileSupabaseFn = async ({
  userId,
  name,
  bio,
  location,
  profilePic,
  email,
}: {
  userId: string;
  name?: string;
  bio?: string;
  location?: string;
  profilePic?: string;
  email?: string;
}) => {
  if (!userId) throw new Error("User ID missing");

  await restoreSupabaseSession();

  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    throw new Error("You must be logged in to update your profile.");
  }

  const userProfile = await fetchUserProfile(userId);

  const updateData: Record<string, string> = {};

  if (name !== undefined) updateData.name = name;
  if (bio !== undefined) updateData.bio = bio;
  if (location !== undefined) updateData.location = location;
  if (profilePic !== undefined) updateData.profilePic = profilePic;
  if (email !== undefined) updateData.email = email;

  if (Object.keys(updateData).length === 0) {
    throw new Error("Nothing to update.");
  }

  const runUpdate = async (column: "auth_user_id" | "id", value: string) => {
    return supabase
      .from("users")
      .update(updateData)
      .eq(column, value)
      .select()
      .maybeSingle();
  };

  const authUserId = userProfile?.auth_user_id || authUser.id;
  let { data, error } = await runUpdate("auth_user_id", authUserId);

  if (!data && !error && userProfile?.id) {
    ({ data, error } = await runUpdate("id", userProfile.id));
  }

  if (error) {
    if (/column|does not exist|schema cache/i.test(error.message)) {
      throw new Error(
        "Profile columns missing in database. Add bio/location columns in Supabase."
      );
    }
    throw error;
  }

  if (!data) {
    throw new Error(
      "Profile update blocked by Supabase RLS. Run the users update policy SQL in Supabase SQL Editor."
    );
  }

  return data;
};

export const updateUserPasswordSupabaseFn = async (newPassword: string) => {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
  return true;
};

// 3. Fetch User's Own Created Recipes
export const fetchMyRecipes = async (authOrTableUserId: string) => {
  if (!authOrTableUserId) return [];

  const userProfile = await fetchUserProfile(authOrTableUserId);
  if (!userProfile) return [];

  const { data, error } = await supabase
    .from("recipes")
    .select("*")
    .eq("user_id", userProfile.auth_user_id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
};

// 4. Delete Recipe
export const deleteRecipeSupabaseFn = async (recipeId: string) => {
  const { error } = await supabase.from("recipes").delete().eq("id", recipeId);
  if (error) throw error;
  return true;
};

// 5. Fetch Saved / Bookmarked Recipes (Dynamic - joins recipes + users with explicit FK)
export const fetchSavedRecipes = async (authOrTableUserId: string) => {
  if (!authOrTableUserId) return [];
  type BookmarkRow = {
    id: string;
    created_at: string;
    recipes: (Record<string, unknown> & { id: string; users?: RecipeCreator | null }) | null;
  };

  const { data, error } = await supabase
    .from("recipe_bookmarks")
    .select(
      `
        id,
        created_at,
        recipe_id,
        recipes!recipe_bookmarks_recipe_id_fkey(
          *,
          users!recipes_user_id_auth_fkey(
            name,
            email,
            profilePic
          )
        )
      `
    )
    .eq("user_id", authOrTableUserId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  const rows = (data || []) as unknown as BookmarkRow[];

  return rows.flatMap((bookmark) => {
    const recipe = bookmark.recipes;
    if (!recipe) return [];

    return [
      {
        ...(recipe as Omit<SavedRecipe, "bookmark_id" | "bookmarked_at" | "is_saved_by_user">),
        bookmark_id: bookmark.id,
        bookmarked_at: bookmark.created_at,
        is_saved_by_user: true as const,
      },
    ];
  });
};

// 6. Remove Bookmark / Unsave Recipe (Decrements saves_count to keep in sync)
export const removeBookmarkSupabaseFn = async ({
  userId,
  recipeId,
}: {
  userId: string;
  recipeId: string;
}) => {
  if (!userId) throw new Error("User ID missing");

  // Get current saves_count before deleting
  const { data: recipe } = await supabase
    .from("recipes")
    .select("saves_count")
    .eq("id", recipeId)
    .maybeSingle();

  const { error } = await supabase
    .from("recipe_bookmarks")
    .delete()
    .eq("user_id", userId)
    .eq("recipe_id", recipeId);

  if (error) throw error;

  // Decrement saves_count to keep recipe stats in sync
  if (recipe) {
    await supabase
      .from("recipes")
      .update({
        saves_count: Math.max((recipe.saves_count ?? 0) - 1, 0),
      })
      .eq("id", recipeId);
  }

  return true;
};

export const fetchLikedRecipes = async (authOrTableUserId: string) => {
  if (!authOrTableUserId) return [];
  type LikeRow = {
    id: string;
    created_at: string;
    recipes: (Record<string, unknown> & { id: string; users?: RecipeCreator | null }) | null;
  };

  const { data, error } = await supabase
    .from("recipe_likes")
    .select(
      `
        id,
        created_at,
        recipe_id,
        recipes(
          *,
          users!recipes_user_id_auth_fkey(
            name,
            email,
            profilePic
          )
        )
      `
    )
    .eq("user_id", authOrTableUserId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  const rows = (data || []) as unknown as LikeRow[];

  return rows.flatMap((like) => {
    const recipe = like.recipes;
    if (!recipe) return [];

    return [
      {
        ...(recipe as Omit<LikedRecipe, "like_id" | "liked_at" | "is_liked_by_user">),
        like_id: like.id,
        liked_at: like.created_at,
        is_liked_by_user: true as const,
      },
    ];
  });
};

// 7. Fetch User Collections
export const fetchUserCollections = async (authOrTableUserId: string) => {
  if (!authOrTableUserId) return [];

  const userProfile = await fetchUserProfile(authOrTableUserId);
  if (!userProfile) return [];

  const { data, error } = await supabase
    .from("collections")
    .select("*")
    .eq("user_id", userProfile.id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
};

// 8. Fetch Meal Plan History
export const fetchMealPlans = async (authOrTableUserId: string) => {
  if (!authOrTableUserId) return [];

  const userProfile = await fetchUserProfile(authOrTableUserId);
  if (!userProfile) return [];

  const { data, error } = await supabase
    .from("meal_plans")
    .select("*")
    .eq("user_id", userProfile.id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
};
