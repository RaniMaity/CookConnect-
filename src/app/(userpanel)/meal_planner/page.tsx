"use client";

import BottomInfoCards from "@/components/user/meal-planner/BottomInfoCards";

import PlannerHeader from "@/components/user/meal-planner/PlannerHeader";
import SuggestionSidebar from "@/components/user/meal-planner/SuggestionSidebar";
import GroceryModal from "@/components/user/meal-planner/GroceryModal";
import AddRecipeModal from "@/components/user/meal-planner/AddRecipeModal";
import CalendarGrid from "@/components/user/meal-planner/CalenderGrid";
import EditMealModal from "@/components/user/meal-planner/EditModal";

export default function MealPlannerPage() {
  return (
    <div className="flex gap-6">
      <div className="flex-1">
        <PlannerHeader />
        <CalendarGrid />
        <BottomInfoCards />
      </div>

      <div className="hidden xl:block">
        <SuggestionSidebar />
      </div>

      <GroceryModal />
      <AddRecipeModal />
      <EditMealModal />
    </div>
  );
}