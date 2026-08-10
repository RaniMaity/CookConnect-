import { create } from "zustand";

interface AdminContentStore {
  recipePage: number;
  recipeLimit: number;
  recipeSearch: string;
  recipeStatus: string;
  recipeCuisine: string;
  recipeSort: string;

  commentPage: number;
  commentLimit: number;

  setRecipePage: (page: number) => void;
  setRecipePrev: () => void;
  setRecipeNext: () => void;
  setRecipeLimit: (limit: number) => void;
  setRecipeSearch: (search: string) => void;
  setRecipeStatus: (status: string) => void;
  setRecipeCuisine: (cuisine: string) => void;
  setRecipeSort: (sort: string) => void;

  setCommentPage: (page: number) => void;
  setCommentPrev: () => void;
  setCommentNext: () => void;
  setCommentLimit: (limit: number) => void;
}

export const useAdminContentStore = create<AdminContentStore>((set, get) => ({
  recipePage: 1,
  recipeLimit: 10,
  recipeSearch: "",
  recipeStatus: "ALL",
  recipeCuisine: "ALL",
  recipeSort: "newest",

  commentPage: 1,
  commentLimit: 10,

  setRecipePage: (page) => set({ recipePage: page }),
  setRecipePrev: () => {
    if (get().recipePage > 1) {
      set({ recipePage: get().recipePage - 1 });
    }
  },
  setRecipeNext: () => set({ recipePage: get().recipePage + 1 }),
  setRecipeLimit: (limit) => set({ recipeLimit: limit, recipePage: 1 }),
  setRecipeSearch: (search) => set({ recipeSearch: search, recipePage: 1 }),
  setRecipeStatus: (status) => set({ recipeStatus: status, recipePage: 1 }),
  setRecipeCuisine: (cuisine) => set({ recipeCuisine: cuisine, recipePage: 1 }),
  setRecipeSort: (sort) => set({ recipeSort: sort, recipePage: 1 }),

  setCommentPage: (page) => set({ commentPage: page }),
  setCommentPrev: () => {
    if (get().commentPage > 1) {
      set({ commentPage: get().commentPage - 1 });
    }
  },
  setCommentNext: () => set({ commentPage: get().commentPage + 1 }),
  setCommentLimit: (limit) => set({ commentLimit: limit, commentPage: 1 }),
}));