import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchUserProfile,
  updateProfileSupabaseFn,
  fetchMyRecipes,
  deleteRecipeSupabaseFn,
  fetchSavedRecipes,
  removeBookmarkSupabaseFn,
  fetchLikedRecipes,
  fetchUserCollections,
  fetchMealPlans,
  type SavedRecipe,
  type LikedRecipe,
} from "@/services/profile.service";
import { toggleRecipeLikeSupabaseFn } from "@/services/recipe.service";

// User Profile Hook
export const useProfile = (userId: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["profile", userId],
    queryFn: () => fetchUserProfile(userId),
    enabled: !!userId,
  });

  const updateMutation = useMutation({
    mutationFn: updateProfileSupabaseFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile", userId] });
    },
  });

  return {
    ...query,
    updateProfile: updateMutation.mutateAsync,
    isSavingProfile: updateMutation.isPending,
    isSavingAvatar: updateMutation.isPending,
  };
};

// My Recipes Hook
export const useMyRecipes = (userId: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["my-recipes", userId],
    queryFn: () => fetchMyRecipes(userId),
    enabled: !!userId,
  });

  const deleteMutation = useMutation({
    mutationFn: (recipeId: string) => deleteRecipeSupabaseFn(recipeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-recipes", userId] });
      queryClient.invalidateQueries({ queryKey: ["profile", userId] });
    },
  });

  return { ...query, deleteRecipe: deleteMutation.mutate };
};

// Saved Recipes Hook (Fully Dynamic with Cache Invalidation)
export const useSavedRecipes = (userId: string) => {
  const queryClient = useQueryClient();
  type SavedRecipeCacheItem = { id: string };

  const query = useQuery<any>({
    queryKey: ["saved-recipes", userId],
    queryFn: () => fetchSavedRecipes(userId) as any,
    enabled: !!userId,
  });

  const removeMutation = useMutation({
    mutationFn: ({ userId, recipeId }: { userId: string; recipeId: string }) =>
      removeBookmarkSupabaseFn({ userId, recipeId }),
    onMutate: async ({ recipeId}) => {
      await queryClient.cancelQueries({ queryKey: ["saved-recipes", userId] });

      const previous = queryClient.getQueryData<SavedRecipeCacheItem[]>([
        "saved-recipes",
        userId,
      ]);

      queryClient.setQueryData<SavedRecipeCacheItem[]>(["saved-recipes", userId], (current) => {
        if (!current) return current;
        return current.filter((r) => r.id !== recipeId);
      });

      return { previous };
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["saved-recipes", userId], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["saved-recipes", userId] });
      queryClient.invalidateQueries({ queryKey: ["explore-recipes"] });
      queryClient.invalidateQueries({ queryKey: ["recipes"] });
      queryClient.invalidateQueries({ queryKey: ["recipe"] });
      queryClient.invalidateQueries({ queryKey: ["my-recipes"] });
    },
  });

  return {
    ...query,
    removeSaved: removeMutation.mutate,
    removeSavedAsync: removeMutation.mutateAsync,
    isRemovingSaved: removeMutation.isPending,
  };
};

export const useLikedRecipes = (userId: string) => {
  const queryClient = useQueryClient();
  type LikedRecipeCacheItem = { id: string };

  const query = useQuery<any>({
    queryKey: ["liked-recipes", userId],
    queryFn: () => fetchLikedRecipes(userId) as any,
    enabled: !!userId,
  });

  const unlikeMutation = useMutation({
    mutationFn: async (recipeId: string) => {
      const result = await toggleRecipeLikeSupabaseFn(recipeId);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onMutate: async (recipeId) => {
      await queryClient.cancelQueries({ queryKey: ["liked-recipes", userId] });

      const previous = queryClient.getQueryData<LikedRecipeCacheItem[]>([
        "liked-recipes",
        userId,
      ]);

      queryClient.setQueryData<LikedRecipeCacheItem[]>(["liked-recipes", userId], (current) => {
        if (!current) return current;
        return current.filter((r) => r.id !== recipeId);
      });

      return { previous };
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["liked-recipes", userId], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["liked-recipes", userId] });
      queryClient.invalidateQueries({ queryKey: ["explore-recipes"] });
      queryClient.invalidateQueries({ queryKey: ["recipes"] });
      queryClient.invalidateQueries({ queryKey: ["recipe"] });
    },
  });

  return {
    ...query,
    unlikeRecipe: unlikeMutation.mutate,
    unlikeRecipeAsync: unlikeMutation.mutateAsync,
    isUnliking: unlikeMutation.isPending,
  };
};

// Collections Hook
export const useCollections = (userId: string) => {
  return useQuery({
    queryKey: ["collections", userId],
    queryFn: () => fetchUserCollections(userId),
    enabled: !!userId,
  });
};

// Meal Plans Hook
export const useMealPlans = (userId: string) => {
  return useQuery({
    queryKey: ["meal-plans", userId],
    queryFn: () => fetchMealPlans(userId),
    enabled: !!userId,
  });
};
