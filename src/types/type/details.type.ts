export interface Ingredient {
  id: number;
  title: string;
  subtitle: string;
  completed: boolean;
}

export interface PreparationStep {
  id: number;
  title: string;
  description: string;
  duration: string;
}

export interface RecipePreparation {
  ingredients: Ingredient[];
  steps: PreparationStep[];
}