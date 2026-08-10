import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAdminRecipesSupabaseFn,
  deleteRecipeSupabaseFn,
  toggleFeaturedRecipeSupabaseFn,
} from "@/services/adminRecipes.service";

interface UseAdminRecipesParams {
  page: number;
  limit: number;
  search: string;
  status: string;
  sort: string;
}

export const useAdminRecipes = (params: UseAdminRecipesParams) => {
  return useQuery({
    queryKey: [
      "admin-recipes",
      params.page,
      params.limit,
      params.search,
      params.status,
      params.sort,
    ],
    queryFn: () => getAdminRecipesSupabaseFn(params),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useToggleFeaturedRecipe = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleFeaturedRecipeSupabaseFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-recipes"] });
    },
  });
};

export const useDeleteRecipe = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteRecipeSupabaseFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-recipes"] });
    },
  });
};