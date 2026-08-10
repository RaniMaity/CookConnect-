import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useDiscoveryStore } from "@/store/useDiscoveryStore";
import { 
  fetchFeaturedRecipes, 
  fetchInfiniteRecipes, 
  fetchRecipesByTagGroup,
  DiscoveryTagGroup,
  FetchRecipesParams 
} from "@/services/discovery.service";

// Featured Recipes
export function useFeaturedRecipes() {
  return useQuery({
    queryKey: ["recipes", "featured"] as const,
    queryFn: fetchFeaturedRecipes,
    staleTime: 1000 * 30,
  });
}

export function useDiscoveryTaggedRecipes(group: DiscoveryTagGroup) {
  const limits: Record<DiscoveryTagGroup, number> = {
    seasonal: 8,
    comfortFood: 4,
    onePot: 4,
  };

  return useQuery({
    queryKey: ["recipes", "discovery", group] as const,
    queryFn: () => fetchRecipesByTagGroup(group, limits[group]),
    staleTime: 1000 * 30,
  });
}

// Infinite Scroll & Filtered Recipes
export function useInfiniteRecipes() {
  const filters = useDiscoveryStore((state) => state.filters);

  return useInfiniteQuery({
    queryKey: ["recipes", "infinite", filters] as const,
    queryFn: ({ pageParam = 1, signal }: { pageParam: number; signal?: AbortSignal }) => {
      const params: FetchRecipesParams = {
        pageParam,
        limit: 8,
        searchQuery: filters.searchQuery,
        cuisine: filters.cuisine,
        maxPrepTime: filters.maxPrepTime,
        difficulty: filters.difficulty,
        signal,
      };
      return fetchInfiniteRecipes(params);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage: any[], allPages: any[][]): number | undefined => {
      if (!lastPage || lastPage.length < 8) {
        return undefined;
      }
      return allPages.length + 1;
    },
  });
}