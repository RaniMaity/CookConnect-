import { compressImage } from "@/lib/helpers/imageCompressor";
import { supabase } from "@/lib/supabsae.config";
import { createNotificationSupabaseFn } from "@/services/notification.service";

export const RECIPE_PUBLISH_STATUS = {
  PUBLISHED: "published",
  DRAFT: "draft",
} as const;

export const isRecipePublished = (publishingStatus?: string | null) =>
  publishingStatus?.toLowerCase() === RECIPE_PUBLISH_STATUS.PUBLISHED;

export const canViewRecipe = (
  recipe: { publishing_status?: string | null; user_id?: string | null },
  authUserId?: string | null
) => {
  if (isRecipePublished(recipe.publishing_status)) return true;
  if (!authUserId || !recipe.user_id) return false;
  return recipe.user_id === authUserId;
};

export interface Ingredient {
  quantity: string;
  item: string;
}

export interface MethodStep {
  description: string;
  duration: number;
}

export interface CreateRecipePayload {
  userId?: string;
  title: string;
  description: string;
  prepTime: number | string;
  cookTime: number | string;
  servings?: number | string;
  difficulty?: string;
  cuisineType: string;
  category?: string;
  calories?: number | string;
  protein?: number | string;
  carbs?: number | string;
  fat?: number | string;
  tags: string[];
  ingredients: Ingredient[];
  methodSteps: MethodStep[];
  files: File[];
  isPublished?: boolean;
}

function safeParseArray(data: any): any[] {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (typeof data === "string") {
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

export const createRecipeSupabaseFn = async (payload: CreateRecipePayload) => {
  try {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return { success: false, message: "User not authenticated! Please log in." };
    }

    const uploadedMediaUrls: string[] = [];

    if (payload.files && payload.files.length > 0) {
      for (const rawFile of payload.files) {
        const compressedFile = await compressImage(rawFile);
        const fileExt = compressedFile.type?.split("/")[1] || "jpg";
        const filename = `recipe-${crypto.randomUUID()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("recipe-media")
          .upload(filename, compressedFile);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from("recipe-media")
          .getPublicUrl(filename);

        if (publicUrlData?.publicUrl) {
          uploadedMediaUrls.push(publicUrlData.publicUrl);
        }
      }
    }

    const { data: recipe, error: dbError } = await supabase
      .from("recipes")
      .insert({
        user_id: user.id,
        title: payload.title,
        description: payload.description,
        prep_time_min: Number(payload.prepTime) || 0,
        cook_time_min: Number(payload.cookTime) || 0,
        servings: Number(payload.servings) || 1,
        difficulty: payload.difficulty || "Medium",
        cuisine_type: payload.cuisineType,
        category: payload.category?.trim() || "Main Course",
        tags: payload.tags,
        publishing_status: payload.isPublished ? "published" : "draft",
        calories: Number(payload.calories) || 0,
        protein: Number(payload.protein) || 0,
        carbs: Number(payload.carbs) || 0,
        fat: Number(payload.fat) || 0,
        ingredients: payload.ingredients,
        steps: payload.methodSteps,
        image_url: uploadedMediaUrls[0] || null,
        video_url: uploadedMediaUrls[1] || null,
      })
      .select()
      .single();

    if (dbError) throw dbError;

    return {
      success: true,
      message: payload.isPublished ? "Recipe published successfully!" : "Draft saved successfully!",
      data: recipe,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "Failed to create recipe",
    };
  }
};

export const updateRecipeSupabaseFn = async (id: string, payload: Partial<CreateRecipePayload>) => {
  try {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return { success: false, message: "You are not authorized to edit this recipe" };
    }

    const { data, error } = await supabase
      .from("recipes")
      .update({
        title: payload.title,
        description: payload.description,
        prep_time_min: payload.prepTime !== undefined ? Number(payload.prepTime) : undefined,
        cook_time_min: payload.cookTime !== undefined ? Number(payload.cookTime) : undefined,
        servings: payload.servings !== undefined ? Number(payload.servings) : undefined,
        difficulty: payload.difficulty,
        cuisine_type: payload.cuisineType,
        category: payload.category,
        tags: payload.tags,
        publishing_status: payload.isPublished ? "published" : "draft",
        calories: payload.calories !== undefined ? Number(payload.calories) : undefined,
        protein: payload.protein !== undefined ? Number(payload.protein) : undefined,
        carbs: payload.carbs !== undefined ? Number(payload.carbs) : undefined,
        fat: payload.fat !== undefined ? Number(payload.fat) : undefined,
        ingredients: payload.ingredients,
        steps: payload.methodSteps,
      })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) throw error;
    return { success: true, message: "Recipe updated successfully!", data };
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to update recipe" };
  }
};

export const deleteRecipeSupabaseFn = async (recipeId: string) => {
  try {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return { success: false, message: "You are not authorized to delete this recipe" };
    }

    const { error } = await supabase
      .from("recipes")
      .delete()
      .eq("id", recipeId)
      .eq("user_id", user.id);

    if (error) throw error;
    return { success: true, message: "Recipe deleted successfully!" };
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to delete recipe" };
  }
};

export const getAllRecipesSupabaseFn = async () => {
  try {
    const { data, error } = await supabase
      .from("recipes")
      .select("*")
      .eq("publishing_status", RECIPE_PUBLISH_STATUS.PUBLISHED)
      .order("created_at", { ascending: false });

    if (error) throw error;

    const formattedData = (data || []).map((recipe) => ({
      ...recipe,
      creatorName: recipe.users?.name || "Chef User",
      creatorAvatar: recipe.users?.profilePic || "/users/avatar-placeholder.svg",
      ingredients: safeParseArray(recipe.ingredients),
      steps: safeParseArray(recipe.steps || recipe.methodSteps),
    }));

    return { success: true, data: formattedData };
  } catch (error: any) {
    return { success: false, message: error.message, data: [] };
  }
};

export const getAllRecipeIdsSupabaseFn = async (): Promise<string[]> => {
  try {
    const { data, error } = await supabase.from("recipes").select("id");
    if (error || !data) return [];
    return data.map((item) => item.id);
  } catch {
    return [];
  }
};

export const getRecipeByIdSupabaseFn = async (id: string) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: recipe, error } = await supabase
    .from("recipes")
    .select(`
      *,
      users!recipes_user_id_auth_fkey(
        name,
        email,
        profilePic
      )
    `)
    .eq("id", id)
    .maybeSingle();

  if (error || !recipe) {
    console.error("Recipe Error:", error);
    return null;
  }

  if (!canViewRecipe(recipe, user?.id ?? null)) {
    return null;
  }

  const [
    { count: likesCount },
    { count: savesCount },
    { data: myLike },
    { data: myBookmark },
  ] = await Promise.all([
    supabase
      .from("recipe_likes")
      .select("*", { count: "exact", head: true })
      .eq("recipe_id", id),

    supabase
      .from("recipe_bookmarks")
      .select("*", { count: "exact", head: true })
      .eq("recipe_id", id),

    user
      ? supabase
          .from("recipe_likes")
          .select("*")
          .eq("recipe_id", id)
          .eq("user_id", user.id)
      : Promise.resolve({ data: [], error: null }),

    user
      ? supabase
          .from("recipe_bookmarks")
          .select("*")
          .eq("recipe_id", id)
          .eq("user_id", user.id)
      : Promise.resolve({ data: [], error: null }),
  ]);

  return {
    ...recipe,
    creatorName: recipe.users?.name || "Chef User",
      creatorAvatar: recipe.users?.profilePic || "/users/avatar-placeholder.svg",
    ingredients: safeParseArray(recipe.ingredients),
    steps: safeParseArray(recipe.steps || recipe.methodSteps),
    likes_count: Number(recipe.likes_count ?? likesCount ?? 0),
    saves_count: Number(recipe.saves_count ?? savesCount ?? 0),
    is_liked_by_user: (myLike?.length ?? 0) > 0,
    is_saved_by_user: (myBookmark?.length ?? 0) > 0,
  };
};

export const toggleRecipeLikeSupabaseFn = async (recipeId: string) => {
  try {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error("Please login first.");
    }

    const { data: recipe, error: recipeError } = await supabase
      .from("recipes")
      .select("id,user_id,likes_count")
      .eq("id", recipeId)
      .single();

    if (recipeError || !recipe) {
      throw new Error("Recipe not found.");
    }

    if (recipe.user_id === user.id) {
      throw new Error("You can't like your own recipe.");
    }

    const { data: existingLike } = await supabase
      .from("recipe_likes")
      .select("id")
      .eq("recipe_id", recipeId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (existingLike) {
      await supabase
        .from("recipe_likes")
        .delete()
        .eq("id", existingLike.id);

      await supabase
        .from("recipes")
        .update({
          likes_count: Math.max((recipe.likes_count ?? 0) - 1, 0),
        })
        .eq("id", recipeId);

      return {
        success: true,
        liked: false,
        message: "Recipe unliked.",
      };
    }

    await supabase.from("recipe_likes").insert({
      recipe_id: recipeId,
      user_id: user.id,
    });

    await supabase
      .from("recipes")
      .update({
        likes_count: (recipe.likes_count ?? 0) + 1,
      })
      .eq("id", recipeId);

    await createNotificationSupabaseFn({
      receiverId: recipe.user_id,
      senderId: user.id,
      recipeId,
      type: "LIKE",
      title: "New Like",
      message: "Someone liked your recipe.",
    });

    return {
      success: true,
      liked: true,
      message: "Recipe liked.",
    };
  } catch (err: any) {
    return {
      success: false,
      liked: false,
      message: err.message,
    };
  }
};

export const toggleRecipeBookmarkSupabaseFn = async (recipeId: string) => {
  try {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error("Please login first.");
    }

    const { data: recipe, error: recipeError } = await supabase
      .from("recipes")
      .select("id,user_id,saves_count")
      .eq("id", recipeId)
      .single();

    if (recipeError || !recipe) {
      throw new Error("Recipe not found.");
    }

    if (recipe.user_id === user.id) {
      throw new Error("You can't save your own recipe.");
    }

    const { data: existingBookmark } = await supabase
      .from("recipe_bookmarks")
      .select("id")
      .eq("recipe_id", recipeId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (existingBookmark) {
      const { error: deleteError } = await supabase
        .from("recipe_bookmarks")
        .delete()
        .eq("id", existingBookmark.id);

      if (deleteError) throw deleteError;

      await supabase
        .from("recipes")
        .update({
          saves_count: Math.max((recipe.saves_count ?? 0) - 1, 0),
        })
        .eq("id", recipeId);

      return {
        success: true,
        saved: false,
        message: "Recipe removed from saved recipes.",
      };
    }

    const { error: insertError } = await supabase
      .from("recipe_bookmarks")
      .insert({
        recipe_id: recipeId,
        user_id: user.id,
      });

    if (insertError) throw insertError;

    await supabase
      .from("recipes")
      .update({
        saves_count: (recipe.saves_count ?? 0) + 1,
      })
      .eq("id", recipeId);

    await createNotificationSupabaseFn({
      receiverId: recipe.user_id,
      senderId: user.id,
      recipeId,
      type: "BOOKMARK",
      title: "Recipe Saved",
      message: "Someone saved your recipe.",
    });

    return {
      success: true,
      saved: true,
      message: "Recipe saved successfully.",
    };
  } catch (err: any) {
    return {
      success: false,
      saved: false,
      message: err.message || "Something went wrong.",
    };
  }
};

export const recordRecipeViewSupabaseFn = async (recipeId: string) => {
  try {
    const { error } = await supabase.rpc("increment_recipe_view", {
      recipe_id: recipeId,
    });

    if (error) throw error;

    return {
      success: true,
      viewed: true,
      message: "View recorded successfully.",
    };
  } catch (err: any) {
    return {
      success: false,
      viewed: false,
      message: err.message || "Failed to record view.",
    };
  }
};

export const createRecipeReviewSupabaseFn = async ({
  recipeId,
  rating,
  comment,
}: {
  recipeId: string;
  rating: number;
  comment: string;
}) => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return {
        success: false,
        message: "Please login first.",
      };
    }

    const { data: recipe, error: recipeError } = await supabase
      .from("recipes")
      .select("id,user_id")
      .eq("id", recipeId)
      .single();

    if (recipeError || !recipe) {
      throw new Error("Recipe not found.");
    }

    if (recipe.user_id === user.id) {
      return {
        success: false,
        message: "You can't review your own recipe.",
      };
    }

    const { data: reviewerProfile } = await supabase
      .from("users")
      .select("name")
      .eq("auth_user_id", user.id)
      .maybeSingle();

    const reviewerName =
      reviewerProfile?.name ||
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0] ||
      "User";

    const { data: existingReview } = await supabase
      .from("recipe_reviews")
      .select("id")
      .eq("recipe_id", recipeId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (existingReview) {
      const { error: updateReviewError } = await supabase
        .from("recipe_reviews")
        .update({
          rating,
          comment,
          user_name: reviewerName,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existingReview.id);

      if (updateReviewError) throw updateReviewError;
    } else {
      const { error: insertReviewError } = await supabase
        .from("recipe_reviews")
        .insert({
          recipe_id: recipeId,
          user_id: user.id,
          user_name: reviewerName,
          rating,
          comment,
        });

      if (insertReviewError) throw insertReviewError;
    }

    const { error: updateRecipeError } = await supabase.rpc(
      "refresh_recipe_review_summary",
      { target_recipe_id: recipeId }
    );

    if (updateRecipeError) throw updateRecipeError;

    const notificationResult = await createNotificationSupabaseFn({
      receiverId: recipe.user_id,
      senderId: user.id,
      recipeId,
      type: "REVIEW",
      title: "New Review",
      message: "Someone reviewed your recipe.",
    });

    if (!notificationResult.success) {
      throw new Error(notificationResult.message || "Review saved, but notification could not be created.");
    }

    return {
      success: true,
      message: "Review submitted successfully.",
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message,
    };
  }
};
