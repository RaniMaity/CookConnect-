export interface Ingredient {
  name: string;
  quantity: string;
  checked?: boolean;
}

export interface Step {
  step_number?: number;
  title?: string;
  description: string;
  duration?: number; // In minutes
  status?: "pending" | "active" | "completed";
}

export interface RecipeDetail {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  prep_time_min?: number;
  cook_time_min?: number;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine_type?: string;
  category?: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  image_url?: string;
  video_url?: string;
  ingredients: Ingredient[];
  steps: Step[];
}