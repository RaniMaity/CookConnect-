import { useQuery, useMutation, useInfiniteQuery, useQueryClient } from "@tanstack/react-query";

import { usePlannerStore } from "@/store/usePlannerStore";
import { useGroceryStore } from "@/store/useGroceryStore";
import { useState, useEffect } from "react";
import { mealPlanService } from "@/services/mealplan.service";

// Debounce Custom Hook
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

// 1. Fetch Meal Plans Hook
export const useMealPlans = () => {
  const weekDays = usePlannerStore((state) => state.weekDays);
  const startDate = weekDays[0]?.dateStr;
  const endDate = weekDays[6]?.dateStr;

  return useQuery({
    queryKey: ["meal_plans", startDate, endDate],
    queryFn: () => mealPlanService.getMealPlans(startDate, endDate),
    enabled: Boolean(startDate && endDate),
  });
};

// 2. Add Meal Plan Mutation
export const useAddMealPlan = () => {
  const queryClient = useQueryClient();
  const addRecipeId = usePlannerStore((state) => state.addRecipeId);

  return useMutation({
    mutationFn: mealPlanService.addMealPlan,
    onSuccess: (data) => {
      addRecipeId(data.recipe_id);
      queryClient.invalidateQueries({ queryKey: ["meal_plans"] });
    },
  });
};

// 3. Edit / Update Meal Plan Mutation
export const useUpdateMealPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: mealPlanService.updateMealPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["meal_plans"] });
    },
  });
};

// 4. Delete Meal Plan Mutation
export const useDeleteMealPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: mealPlanService.deleteMealPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["meal_plans"] });
    },
  });
};

// 5. Suggested Recipes for Sidebar (slot-aware sort via recipe category)
export const useSuggestedRecipes = () => {
  const sidebarSearch = usePlannerStore((state) => state.sidebarSearch);
  const suggestionMealType = usePlannerStore((state) => state.suggestionMealType);
  const debouncedSearch = useDebounce(sidebarSearch, 400);

  return useQuery({
    queryKey: ["suggested_recipes", debouncedSearch, suggestionMealType],
    queryFn: () =>
      mealPlanService.getSuggestedRecipes({
        search: debouncedSearch,
        mealType: suggestionMealType,
      }),
  });
};

// 5b. Infinite variant (reuses sorted list, client-side pages)
export const useInfiniteSuggestedRecipes = () => {
  const sidebarSearch = usePlannerStore((state) => state.sidebarSearch);
  const suggestionMealType = usePlannerStore((state) => state.suggestionMealType);
  const debouncedSearch = useDebounce(sidebarSearch, 400);

  return useInfiniteQuery({
    queryKey: ["suggested_recipes_infinite", debouncedSearch, suggestionMealType],
    queryFn: ({ pageParam = 0 }) =>
      mealPlanService.getInfiniteSuggestedRecipes({
        pageParam,
        search: debouncedSearch,
        mealType: suggestionMealType,
      }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 0,
  });
};

// 6. Modal Search Hook
export const useSearchRecipes = () => {
  const searchQuery = usePlannerStore((state) => state.searchQuery);
  const mealType = usePlannerStore((state) => state.addRecipeModal.mealType);
  const debouncedSearch = useDebounce(searchQuery, 400);
  const isOpen = usePlannerStore((state) => state.addRecipeModal.isOpen);

  return useQuery({
    queryKey: ["search_recipes", debouncedSearch, mealType],
    queryFn: () => mealPlanService.searchRecipes(debouncedSearch, mealType),
    enabled: isOpen,
  });
};

// 7. Generate Grocery List Hook
export const useGenerateGrocery = () => {
  const weekDays = usePlannerStore((state) => state.weekDays);
  const openModal = useGroceryStore((state) => state.openModal);
  const startDate = weekDays[0]?.dateStr;
  const endDate = weekDays[6]?.dateStr;

  return useMutation({
    mutationFn: () => mealPlanService.generateGroceryList(startDate, endDate),
    onSuccess: (newListId) => openModal(newListId),
  });
};

// 8. Grocery Items & Toggle Hook
export const useGroceryItems = () => {
  const activeListId = useGroceryStore((state) => state.activeListId);
  const isModalOpen = useGroceryStore((state) => state.isModalOpen);
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["grocery_items", activeListId],
    queryFn: () => mealPlanService.getGroceryItems(activeListId!),
    enabled: Boolean(activeListId && isModalOpen),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, is_checked }: { id: string; is_checked: boolean }) =>
      mealPlanService.toggleGroceryItem(id, is_checked),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["grocery_items", activeListId] });
    },
  });

  return { ...query, toggleMutation };
};