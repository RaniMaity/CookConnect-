import { supabase } from "@/lib/supabsae.config";

import { sortRecipesByMealSlotPriority } from "@/services/explore.service";

export interface MealPlanItem {
  id: string;
  user_id: string;
  date: string;
  meal_type: "Breakfast" | "Lunch" | "Dinner" | "Snack";
  recipe_id: string;
  recipes?: {
    id: string;
    title: string;
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
    ingredients?: any;
    image_url?: string;
  };
}

function parseQuantity(qStr: string): { amount: number; unit: string } {
  if (!qStr) return { amount: 1, unit: "" };

  const match = qStr.toString().trim().match(/^([\d.]+)\s*(.*)$/);
  if (match) {
    const amount = parseFloat(match[1]) || 1;
    const unit = match[2] ? match[2].trim().toLowerCase() : "";
    return { amount, unit };
  }
  return { amount: 1, unit: qStr.trim() };
}

function detectCategory(name: string): string {
  const lowerName = name.toLowerCase();

  if (/fish|chicken|mutton|beef|prawn|shrimp|egg|meat/i.test(lowerName)) {
    return "Meat & Seafood";
  }
  if (/onion|potato|tomato|garlic|ginger|chiile|chili|lemon|coriander|spinach|vegetable|fruit/i.test(lowerName)) {
    return "Produce";
  }
  if (/milk|butter|cheese|paneer|curd|yogurt|cream/i.test(lowerName)) {
    return "Dairy";
  }
  if (/oil|salt|sugar|turmeric|cumin|coriander powder|rice|flour|atta|maida|dal|lentils|spice/i.test(lowerName)) {
    return "Pantry & Staples";
  }

  return "General";
}

export const mealPlanService = {
  async getMealPlans(startDate: string, endDate: string) {
    if (!startDate || !endDate) return [];
    const { data, error } = await supabase
      .from("meal_plans")
      .select("*, recipes(*)")
      .gte("date", startDate)
      .lte("date", endDate);

    if (error) throw new Error(error.message);
    return data as MealPlanItem[];
  },

  async addMealPlan(payload: { date: string; meal_type: string; recipe_id: string }) {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) throw new Error("Please login first!");

    const { data, error } = await supabase
      .from("meal_plans")
      .insert({
        user_id: userData.user.id,
        date: payload.date,
        meal_type: payload.meal_type,
        recipe_id: payload.recipe_id,
      })
      .select("*, recipes(*)")
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async updateMealPlan(payload: { id: string; date?: string; meal_type?: string; recipe_id?: string }) {
    const { id, ...updates } = payload;
    const { data, error } = await supabase
      .from("meal_plans")
      .update(updates)
      .eq("id", id)
      .select("*, recipes(*)")
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async deleteMealPlan(id: string) {
    const { error } = await supabase.from("meal_plans").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return id;
  },

  async getSuggestedRecipes({ search = "", mealType = "" }: { search?: string; mealType?: string }) {
    let query = supabase
      .from("recipes")
      .select("*, recipe_reviews(rating)")
      .eq("publishing_status", "published");

    const trimmedSearch = search ? search.trim() : "";
    if (trimmedSearch !== "") {
      query = query.ilike("title", `%${trimmedSearch}%`);
    }

    const { data, error } = await query
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      console.error("Sidebar Supabase Query Error:", error.message);
      throw new Error(error.message);
    }

    const formattedData = (data || []).map((recipe: any) => {
      const reviews = recipe.recipe_reviews || [];
      const avgRating =
        reviews.length > 0
          ? (reviews.reduce((acc: number, r: any) => acc + (r.rating || 0), 0) / reviews.length).toFixed(1)
          : null;

      return {
        ...recipe,
        calculatedRating: avgRating,
      };
    });

    return sortRecipesByMealSlotPriority(formattedData, mealType);
  },

  async getInfiniteSuggestedRecipes({
    pageParam = 0,
    search = "",
    mealType = "",
  }: {
    pageParam?: number;
    search?: string;
    mealType?: string;
  }) {
    const pageSize = 5;
    const sortedRecipes = await this.getSuggestedRecipes({ search, mealType });
    const from = pageParam * pageSize;
    const pageData = sortedRecipes.slice(from, from + pageSize);

    return {
      data: pageData,
      nextPage: from + pageSize < sortedRecipes.length ? pageParam + 1 : undefined,
    };
  },

  async searchRecipes(searchQuery: string, mealType = "") {
    let query = supabase
      .from("recipes")
      .select("id, title, calories, category")
      .eq("publishing_status", "published");
    if (searchQuery.trim()) {
      query = query.ilike("title", `%${searchQuery}%`);
    }
    const { data, error } = await query.order("created_at", { ascending: false }).limit(50);
    if (error) throw new Error(error.message);
    return sortRecipesByMealSlotPriority(data || [], mealType);
  },

  async generateGroceryList(startDate: string, endDate: string) {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) throw new Error("Please login first!");

    const mealPlans = await this.getMealPlans(startDate, endDate);
    const recipesList = mealPlans.map((item) => item.recipes?.ingredients).filter(Boolean);

    if (recipesList.length === 0) {
      throw new Error("Please add some recipes to your planner for this week first!");
    }

    const mergedIngredients: Record<string, { amount: number; unit: string; category: string }> = {};

    recipesList.forEach((ingredientsData) => {
      let list: any[] = [];
      if (Array.isArray(ingredientsData)) list = ingredientsData;
      else if (typeof ingredientsData === "string") {
        try {
          list = JSON.parse(ingredientsData);
        } catch {
          list = ingredientsData.split(",").map((i) => ({ item: i.trim() }));
        }
      }

      list.forEach((ing: any) => {
        const rawName = typeof ing === "string" ? ing : ing.item || ing.name || ing.ingredient || "";
        const name = rawName.trim().toLowerCase();
        if (!name) return;

        const rawQuantity = ing.quantity || ing.amount || "1";
        const category = ing.category || detectCategory(name);
        const { amount, unit } = parseQuantity(rawQuantity);

        if (mergedIngredients[name]) {
          if (mergedIngredients[name].unit === unit) {
            mergedIngredients[name].amount += amount;
          } else if (mergedIngredients[name].unit === "g" && unit === "kg") {
            mergedIngredients[name].amount = mergedIngredients[name].amount / 1000 + amount;
            mergedIngredients[name].unit = "kg";
          } else if (mergedIngredients[name].unit === "kg" && unit === "g") {
            mergedIngredients[name].amount += amount / 1000;
          } else {
            mergedIngredients[name].amount += amount;
          }
        } else {
          mergedIngredients[name] = { amount, unit, category };
        }
      });
    });

    const { data: listData, error: listError } = await supabase
      .from("grocery_lists")
      .insert({ user_id: userData.user.id })
      .select()
      .single();

    if (listError || !listData) throw new Error("Failed to create grocery list.");

    const itemsToInsert = Object.entries(mergedIngredients).map(([name, detail]) => {
      let finalAmount = detail.amount;
      let finalUnit = detail.unit;

      if (finalUnit === "g" && finalAmount >= 1000) {
        finalAmount = finalAmount / 1000;
        finalUnit = "kg";
      }

      const formattedQuantity = `${finalAmount} ${finalUnit}`.trim();

      return {
        grocery_list_id: listData.id,
        ingredient_name: name.charAt(0).toUpperCase() + name.slice(1),
        quantity: formattedQuantity,
        category: detail.category,
        is_checked: false,
      };
    });

    const { error: itemsError } = await supabase.from("grocery_items").insert(itemsToInsert);
    if (itemsError) throw new Error("Failed to insert grocery items.");

    return listData.id;
  },

  async getGroceryItems(listId: string) {
    const { data, error } = await supabase
      .from("grocery_items")
      .select("*")
      .eq("grocery_list_id", listId)
      .order("created_at", { ascending: true });

    if (error) throw new Error(error.message);
    return data;
  },

  async toggleGroceryItem(id: string, is_checked: boolean) {
    const { error } = await supabase
      .from("grocery_items")
      .update({ is_checked })
      .eq("id", id);

    if (error) throw new Error(error.message);
    return { id, is_checked };
  },
};
