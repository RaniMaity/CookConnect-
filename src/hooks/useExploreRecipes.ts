import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabsae.config";
import { useExploreStore } from "@/store/useExploreStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useDebounce } from "@/hooks/useDebounce";
import {
  createRecipeReviewSupabaseFn,
  toggleRecipeLikeSupabaseFn,
  toggleRecipeBookmarkSupabaseFn,
} from "@/services/recipe.service";
import { recipeMatchesDietFilter } from "@/services/explore.service";

const PAGE_SIZE = 8;

export const useExploreRecipes = () => {
  const { filters } = useExploreStore();
  const currentUserId = useAuthStore((state) => state.user?.auth_user_id ?? null);
  const debouncedSearch = useDebounce(filters.search, 500);

  return useInfiniteQuery({
    queryKey: [
      "explore-recipes",
      currentUserId,
      {
        ...filters,
        search: debouncedSearch,
      },
    ],
    queryFn: async ({ pageParam = 0 }) => {
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData?.user?.id;

      // 🟢 Supabase Query (Joined with users table)
      let query = supabase
        .from("recipes")
        .select(
          `
            *,
            users!recipes_user_id_auth_fkey(
              name,
              email,
              profilePic
            )
          `,
          { count: "exact" }
        )
        .eq("publishing_status", "published");

      // 🍲 Cuisine Filter
      if (filters.cuisine && filters.cuisine !== "all") {
        query = query.eq("cuisine_type", filters.cuisine);
      }

      // 🍽️ Category Filter
      if (filters.category && filters.category !== "all") {
        query = query.eq("category", filters.category);
      }

      // ⏱️ Max Time Filter
      if (filters.maxTime && Number(filters.maxTime) > 0) {
        query = query.lte("cook_time_min", Number(filters.maxTime));
      }

      // 📊 Difficulty Filter
      if (filters.difficulty && filters.difficulty !== "all") {
        query = query.eq("difficulty", filters.difficulty);
      }

      // ⭐️ Rating Filter
      if (filters.minRating && filters.minRating > 0) {
        query = query.gte("rating", filters.minRating);
      }

      // ⚡ Calories Filter
      if (filters.maxCalories && filters.maxCalories > 0) {
        query = query.lte("calories", filters.maxCalories);
      }

      //  High Protein Filter
      if (filters.highProtein) {
        query = query.gte("protein", 20);
      }

      // 🔄 Sorting Logic
      switch (filters.sortBy) {
        case "oldest":
          query = query.order("created_at", { ascending: true });
          break;
        case "calories_low":
          query = query.order("calories", { ascending: true });
          break;
        case "calories_high":
          query = query.order("calories", { ascending: false });
          break;
        case "rating":
          query = query.order("rating", { ascending: false });
          break;
        case "newest":
        default:
          query = query.order("created_at", { ascending: false });
          break;
      }

      const { data, error } = await query;
      if (error) throw error;

      if (!data || data.length === 0) return [];

      let finalData = data;

      if (filters.diet && filters.diet !== "all") {
        finalData = finalData.filter((recipe: { tags?: unknown }) =>
          recipeMatchesDietFilter(recipe, filters.diet)
        );
      }

      const searchTerm = debouncedSearch || "";

      // 🟢 Enhanced Multi-field Client-Side Search using debounced keyword
      if (searchTerm.trim() !== "") {
        const keyword = searchTerm.trim().toLowerCase();

        finalData = data.filter((recipe: any) => {
          const titleMatch = recipe.title?.toLowerCase().includes(keyword);
          const descMatch = recipe.description?.toLowerCase().includes(keyword);
          const cuisineMatch = recipe.cuisine_type?.toLowerCase().includes(keyword);
          const categoryMatch = recipe.category?.toLowerCase().includes(keyword);

          const creatorMatch = (
            recipe.users?.name ||
            recipe.users?.email ||
            ""
          )
            .toLowerCase()
            .includes(keyword);

          let ingredientsList = recipe.ingredients;
          if (typeof ingredientsList === "string") {
            try {
              ingredientsList = JSON.parse(ingredientsList);
            } catch {
              ingredientsList = [];
            }
          }

          const ingredientMatch =
            Array.isArray(ingredientsList) &&
            ingredientsList.some((ing: any) =>
              ing.item?.toLowerCase().includes(keyword)
            );

          return (
            titleMatch ||
            descMatch ||
            cuisineMatch ||
            categoryMatch ||
            creatorMatch ||
            ingredientMatch
          );
        });
      }

      // 🟢 Pagination Slice
      const from = pageParam * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;
      const paginatedData = finalData.slice(from, to + 1);

      if (paginatedData.length === 0) return [];

      // 🟢 User Likes & Bookmarks Status Mapping
      if (userId) {
        const recipeIds = paginatedData.map((r) => r.id);

        const [{ data: userLikes }, { data: userBookmarks }] = await Promise.all([
          supabase
            .from("recipe_likes")
            .select("recipe_id")
            .eq("user_id", userId)
            .in("recipe_id", recipeIds),

          supabase
            .from("recipe_bookmarks")
            .select("recipe_id")
            .eq("user_id", userId)
            .in("recipe_id", recipeIds),
        ]);

        const likedSet = new Set(userLikes?.map((l) => l.recipe_id));
        const savedSet = new Set(userBookmarks?.map((s) => s.recipe_id));

        return paginatedData.map((recipe: any) => ({
          ...recipe,
          creatorName:
            recipe.users?.name ||
            recipe.users?.email?.split("@")[0] ||
            "Chef User",
          creatorAvatar:
            recipe.users?.profilePic ||
            "/users/avatar-placeholder.svg",
          is_liked_by_user: likedSet.has(recipe.id),
          is_saved_by_user: savedSet.has(recipe.id),
        }));
      }

      return paginatedData.map((recipe: any) => ({
        ...recipe,
        creatorName:
          recipe.users?.name ||
          recipe.users?.email?.split("@")[0] ||
          "Chef User",
        creatorAvatar:
          recipe.users?.profilePic ||
          "/users/avatar-placeholder.svg",
      }));
    },
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === PAGE_SIZE ? allPages.length : undefined;
    },
    initialPageParam: 0,
    staleTime: 1000 * 5,
  });
};

// 🔴 Like Mutation
export const useToggleLikeMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ recipeId }: { recipeId: string }) =>
      toggleRecipeLikeSupabaseFn(recipeId),

    onSuccess: (response) => {
      if (!response.success) {
        throw new Error(response.message);
      }

      queryClient.invalidateQueries({
        queryKey: ["explore-recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["recipe"],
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

// 🟡 Save / Bookmark Mutation (Updated)
export const useToggleSaveMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ recipeId }: { recipeId: string }) =>
      toggleRecipeBookmarkSupabaseFn(recipeId),

    onSuccess: (response) => {
      if (!response.success) {
        throw new Error(response.message);
      }

      queryClient.invalidateQueries({
        queryKey: ["explore-recipes"],
      });

      queryClient.invalidateQueries({
        queryKey: ["recipes"],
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

// ⭐️ Rating Mutation
export const useRateRecipeMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ recipeId, rating }: { recipeId: string; rating: number }) => {
      const result = await createRecipeReviewSupabaseFn({
        recipeId,
        rating,
        comment: "",
      });

      if (!result.success) throw new Error(result.message);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["explore-recipes"] });
      queryClient.invalidateQueries({ queryKey: ["recipe", variables.recipeId] });
    },
  });
};
