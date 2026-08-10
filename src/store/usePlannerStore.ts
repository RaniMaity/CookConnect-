import { create } from "zustand";

export interface Recipe {
  id: string;
  title: string;
  image_url?: string;
  prep_time_min?: number;
  calories?: number;
  cuisine_type?: string;
  difficulty?: string;
  category?: string;
  rating?: number;
}

interface WeekDay {
  day: string;
  dateStr: string;
  monthFormatted: string;
  fullFormatted: string;
  displayDate: string;
}

interface PlannerState {
  currentWeekOffset: number;
  weekDays: WeekDay[];
  searchQuery: string;
  sidebarSearch: string;
  suggestionMealType: string;
  suggestionVisibleCount: number;
  addedRecipeIds: string[];
  
  // Modals
  addRecipeModal: { isOpen: boolean; dateStr: string; mealType: string };
  quickAddModal: { isOpen: boolean; recipe: Recipe | null; selectedDate: string; selectedMealType: string };
  editMealModal: { 
    isOpen: boolean; 
    mealPlan: any | null; 
    selectedDate: string; 
    selectedMealType: string 
  };

  // Actions
  nextWeek: () => void;
  prevWeek: () => void;
  setSearchQuery: (query: string) => void;
  setSidebarSearch: (query: string) => void;
  loadMoreSuggestions: () => void;
  addRecipeId: (id: string) => void;
  clearAddedRecipeIds: () => void;
  
  openAddRecipeModal: (dateStr: string, mealType: string) => void;
  closeAddRecipeModal: () => void;
  
  openQuickAddModal: (recipe: Recipe) => void;
  closeQuickAddModal: () => void;
  setQuickAddDate: (dateStr: string) => void;
  setQuickAddMealType: (mealType: string) => void;

  // Edit Modal Actions
  openEditMealModal: (mealPlan: any) => void;
  closeEditMealModal: () => void;
  setEditMealDate: (dateStr: string) => void;
  setEditMealType: (mealType: string) => void;
}

const generateWeekDays = (offset: number): WeekDay[] => {
  const today = new Date();
  const startOfWeek = new Date(today);
  const dayOfWeek = today.getDay();
  const diffToMon = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  startOfWeek.setDate(today.getDate() + diffToMon + offset * 7);

  const days: WeekDay[] = [];
  const dayNames = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const date = String(d.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${date}`;

    const monthName = d.toLocaleString("default", { month: "short" });
    const monthFormatted = `${monthName} ${d.getDate()}`;
    const fullFormatted = `${monthName} ${d.getDate()}, ${year}`;
    const displayDate = `${d.getDate()} ${monthName}`;

    days.push({ day: dayNames[i], dateStr, monthFormatted, fullFormatted, displayDate });
  }
  return days;
};

export const usePlannerStore = create<PlannerState>((set, get) => ({
  currentWeekOffset: 0,
  weekDays: generateWeekDays(0),
  searchQuery: "",
  sidebarSearch: "",
  suggestionMealType: "",
  suggestionVisibleCount: 5,
  addedRecipeIds: [],

  addRecipeModal: { isOpen: false, dateStr: "", mealType: "" },
  quickAddModal: { isOpen: false, recipe: null, selectedDate: "", selectedMealType: "Lunch" },
  editMealModal: { 
    isOpen: false, 
    mealPlan: null, 
    selectedDate: "", 
    selectedMealType: "" 
  },

  nextWeek: () => {
    const newOffset = get().currentWeekOffset + 1;
    set({ currentWeekOffset: newOffset, weekDays: generateWeekDays(newOffset) });
  },
  prevWeek: () => {
    const newOffset = get().currentWeekOffset - 1;
    set({ currentWeekOffset: newOffset, weekDays: generateWeekDays(newOffset) });
  },
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSidebarSearch: (query) => set({ sidebarSearch: query, suggestionVisibleCount: 5 }),
  loadMoreSuggestions: () =>
    set((state) => ({ suggestionVisibleCount: state.suggestionVisibleCount + 5 })),
  addRecipeId: (id) => set((state) => ({ addedRecipeIds: [...state.addedRecipeIds, id] })),
  clearAddedRecipeIds: () => set({ addedRecipeIds: [] }),

  openAddRecipeModal: (dateStr, mealType) =>
    set({
      addRecipeModal: { isOpen: true, dateStr, mealType },
      addedRecipeIds: [],
      suggestionMealType: mealType,
      suggestionVisibleCount: 5,
    }),
  closeAddRecipeModal: () => 
    set({ addRecipeModal: { isOpen: false, dateStr: "", mealType: "" }, addedRecipeIds: [] }),

  openQuickAddModal: (recipe) =>
    set({
      quickAddModal: {
        isOpen: true,
        recipe,
        selectedDate: get().weekDays[0]?.dateStr || "",
        selectedMealType: "Lunch",
      },
    }),
  closeQuickAddModal: () => 
    set({ quickAddModal: { isOpen: false, recipe: null, selectedDate: "", selectedMealType: "Lunch" } }),
  setQuickAddDate: (dateStr) => 
    set((state) => ({ quickAddModal: { ...state.quickAddModal, selectedDate: dateStr } })),
  setQuickAddMealType: (mealType) => 
    set((state) => ({ quickAddModal: { ...state.quickAddModal, selectedMealType: mealType } })),

  // Edit Meal Handlers
  openEditMealModal: (mealPlan) =>
    set({
      editMealModal: {
        isOpen: true,
        mealPlan,
        selectedDate: mealPlan?.date || "",
        selectedMealType: mealPlan?.meal_type || "",
      },
    }),
  closeEditMealModal: () =>
    set({
      editMealModal: {
        isOpen: false,
        mealPlan: null,
        selectedDate: "",
        selectedMealType: "",
      },
    }),
  setEditMealDate: (dateStr) =>
    set((state) => ({
      editMealModal: { ...state.editMealModal, selectedDate: dateStr },
    })),
  setEditMealType: (mealType) =>
    set((state) => ({
      editMealModal: { ...state.editMealModal, selectedMealType: mealType },
    })),
}));