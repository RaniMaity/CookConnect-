import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createRecipeSupabaseFn,
  getAllRecipesSupabaseFn,
  deleteRecipeSupabaseFn,
  updateRecipeSupabaseFn,
  getRecipeByIdSupabaseFn,
  toggleRecipeLikeSupabaseFn,
  toggleRecipeBookmarkSupabaseFn,
  recordRecipeViewSupabaseFn,
  type CreateRecipePayload,
} from "@/services/recipe.service";
import { supabase } from "@/lib/supabsae.config";
import { useAuthStore } from "@/store/useAuthStore";

// 🟢 1. All Recipes Query
export const useGetRecipes = () => {
  return useQuery({
    queryKey: ["recipes"],
    queryFn: async () => {
      const response = await getAllRecipesSupabaseFn();
      if (!response.success) throw new Error(response.message);
      return response.data || [];
    },
  });
};

// 🟢 2. Single Recipe Details Query (Global Cache)
export const useGetRecipeById = (id: string) => {
  const userId = useAuthStore((state) => state.user?.auth_user_id ?? null);

  return useQuery({
    queryKey: ["recipe", id, userId],
    queryFn: () => getRecipeByIdSupabaseFn(id),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 5,
  });
};

// 🟢 3. Detail Page - Toggle Like Mutation
export const useDetailToggleLike = (recipeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => toggleRecipeLikeSupabaseFn(recipeId),

    onSuccess: (response) => {
      if (!response.success) {
        throw new Error(response.message);
      }

      queryClient.invalidateQueries({
        queryKey: ["recipe", recipeId],
      });

      queryClient.invalidateQueries({
        queryKey: ["recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["explore-recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["my-recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["saved-recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["liked-recipes"],
      });
    },
  });
};

// 🟢 4. Detail Page - Toggle Save / Bookmark Mutation
export const useDetailToggleSave = (recipeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () =>
      toggleRecipeBookmarkSupabaseFn(recipeId),

    onSuccess: (response) => {
      if (!response.success) {
        throw new Error(response.message);
      }

      queryClient.invalidateQueries({
        queryKey: ["recipe", recipeId],
      });

      queryClient.invalidateQueries({
        queryKey: ["recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["explore-recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["saved-recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["my-recipes"],
      });
    },
  });
};

// 🟢 5. Record Recipe View Mutation (New)
export const useRecordRecipeView = () => {
  return useMutation({
    mutationFn: (recipeId: string) =>
      recordRecipeViewSupabaseFn(recipeId),
  });
};

// 🟢 6. Create Recipe Mutation
export const useCreateRecipe = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateRecipePayload) => {
      const result = await createRecipeSupabaseFn(payload);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: (_result, variables) => {
      queryClient.invalidateQueries({ queryKey: ["my-recipes"] });

      if (variables.isPublished) {
        queryClient.invalidateQueries({ queryKey: ["recipes"] });
        queryClient.invalidateQueries({ queryKey: ["explore-recipes"] });
        queryClient.invalidateQueries({ queryKey: ["trending-recipes-home"] });
        queryClient.invalidateQueries({ queryKey: ["suggested_recipes"] });
        queryClient.invalidateQueries({ queryKey: ["suggested_recipes_infinite"] });
      }
    },
  });
};

// 🟢 7. Update Recipe Mutation
export const useUpdateRecipe = (recipeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: Partial<CreateRecipePayload>) => {
      const result = await updateRecipeSupabaseFn(recipeId, payload);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recipe", recipeId] });
      queryClient.invalidateQueries({ queryKey: ["recipes"] });
      queryClient.invalidateQueries({ queryKey: ["explore-recipes"] });
    },
  });
};
