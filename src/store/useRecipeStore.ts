

import { create } from 'zustand';

export interface Ingredient {
  quantity: string;
  item: string;
}

export interface MethodStep {
  description: string;
  duration: number;
}

interface RecipeFormState {
  currentStep: number;
  title: string;
  description: string;
  prepTime: number | string;
  cookTime: number | string;
  servings: number | string;
  cuisineType: string;
  category: string;
  difficulty: string;
  
  calories: number | string;
  protein: number | string;
  carbs: number | string;
  fat: number | string;

  tags: string[];
  ingredients: Ingredient[];
  methodSteps: MethodStep[];
  files: File[];
  previews: string[];

  // Actions
  setStep: (step: number) => void;
  setField: (field: string, value: any) => void;
  addIngredient: () => void;
  updateIngredient: (index: number, field: keyof Ingredient, value: string) => void;
  removeIngredient: (index: number) => void;
  addMethodStep: () => void;
  updateMethodStep: (index: number, field: keyof MethodStep, value: any) => void;
  removeMethodStep: (index: number) => void;
  addTag: (tag: string) => void;
  removeTag: (tag: string) => void;
  addFiles: (newFiles: File[]) => void;
  removeFile: (index: number) => void;
  resetForm: () => void;
}

export const useRecipeStore = create<RecipeFormState>((set, get) => ({
  currentStep: 1,
  title: '',
  description: '',
  prepTime: '',
  cookTime: '',
  servings: 2,
  cuisineType: 'Bengali / Indian',
  category: 'Main Course',
  difficulty: 'Medium',

  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,

  tags: [],
  ingredients: [{ quantity: '', item: '' }],
  methodSteps: [{ description: '', duration: 0 }],
  files: [],
  previews: [],

  setStep: (step) => set({ currentStep: step }),
  setField: (field, value) => set((state) => ({ ...state, [field]: value })),

  addIngredient: () =>
    set((state) => ({
      ingredients: [...state.ingredients, { quantity: '', item: '' }],
    })),

  updateIngredient: (index, field, value) =>
    set((state) => {
      const updated = [...state.ingredients];
      updated[index][field] = value;
      return { ingredients: updated };
    }),

  removeIngredient: (index) =>
    set((state) => ({
      ingredients: state.ingredients.filter((_, i) => i !== index),
    })),

  addMethodStep: () =>
    set((state) => ({ methodSteps: [...state.methodSteps, { description: '', duration: 0 }] })),

  updateMethodStep: (index, field, value) =>
    set((state) => {
      const updated = state.methodSteps.map((step, i) => {
        if (i === index) {
          return {
            ...step,
            [field]: value,
          };
        }
        return step;
      });

      return { methodSteps: updated };
    }),

  removeMethodStep: (index) =>
    set((state) => ({
      methodSteps: state.methodSteps.filter((_, i) => i !== index),
    })),

  addTag: (tag) =>
    set((state) => {
      if (!tag || state.tags.includes(tag)) return state;
      return { tags: [...state.tags, tag] };
    }),

  removeTag: (tag) =>
    set((state) => ({
      tags: state.tags.filter((t) => t !== tag),
    })),

  addFiles: (newFiles) =>
    set((state) => {
      const updatedFiles = [...state.files, ...newFiles];
      const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
      return {
        files: updatedFiles,
        previews: [...state.previews, ...newPreviews],
      };
    }),

  removeFile: (index) =>
    set((state) => {
      // Memory cleanup for object URL
      if (state.previews[index]) {
        URL.revokeObjectURL(state.previews[index]);
      }
      return {
        files: state.files.filter((_, i) => i !== index),
        previews: state.previews.filter((_, i) => i !== index),
      };
    }),

  resetForm: () => {
    // Memory cleanup for all preview URLs
    const currentPreviews = get().previews;
    currentPreviews.forEach((url) => URL.revokeObjectURL(url));

    set({
      currentStep: 1,
      title: '',
      description: '',
      prepTime: '',
      cookTime: '',
      servings: 2,
      cuisineType: 'Bengali / Indian',
      category: 'Main Course',
      difficulty: 'Medium',
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      tags: [],
      ingredients: [{ quantity: '', item: '' }],
      methodSteps: [{ description: '', duration: 0 }],
      files: [],
      previews: [],
    });
  },
}));