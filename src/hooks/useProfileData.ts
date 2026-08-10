// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import {
//   fetchUserProfile,
//   fetchMyRecipes,
//   deleteRecipeSupabaseFn,
//   fetchSavedRecipes,
//   removeBookmarkSupabaseFn,
// } from "@/services/profile.service";

// // User Profile Hook
// export const useProfile = (userId: string, initialData?: any) => {
//   return useQuery({
//     queryKey: ["profile", userId],
//     queryFn: () => fetchUserProfile(userId),
//     initialData,
//     enabled: !!userId,
//   });
// };

// // My Recipes Hook
// export const useMyRecipes = (userId: string, initialData?: any) => {
//   const queryClient = useQueryClient();

//   const query = useQuery({
//     queryKey: ["my-recipes", userId],
//     queryFn: () => fetchMyRecipes(userId),
//     initialData,
//     enabled: !!userId,
//   });

//   const deleteMutation = useMutation({
//     mutationFn: (recipeId: string) => deleteRecipeSupabaseFn(recipeId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["my-recipes", userId] });
//     },
//   });

//   return { ...query, deleteRecipe: deleteMutation.mutate };
// };

// // Saved Recipes Hook
// export const useSavedRecipes = (userId: string, initialData?: any) => {
//   const queryClient = useQueryClient();

//   const query = useQuery({
//     queryKey: ["saved-recipes", userId],
//     queryFn: () => fetchSavedRecipes(userId),
//     initialData,
//     enabled: !!userId,
//   });

//   const removeMutation = useMutation({
//     mutationFn: (recipeId: string) => removeBookmarkSupabaseFn(userId, recipeId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["saved-recipes", userId] });
//     },
//   });

//   return { ...query, removeSaved: removeMutation.mutate };
// };