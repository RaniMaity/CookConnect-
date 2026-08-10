"use client";

import { X, Calendar as CalendarIcon, Utensils, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { usePlannerStore } from "@/store/usePlannerStore";
import { useUpdateMealPlan } from "@/hooks/useMealPlanner";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

export default function EditMealModal() {
  const {
    editMealModal,
    closeEditMealModal,
    setEditMealDate,
    setEditMealType,
    weekDays,
  } = usePlannerStore();

  const { isOpen, mealPlan, selectedDate, selectedMealType } = editMealModal;
  const { mutate: updateMeal, isPending } = useUpdateMealPlan();

  if (!isOpen || !mealPlan) return null;

  const mealTypes = ["Breakfast", "Lunch", "Dinner", "Snack"];

  const handleUpdate = () => {
    updateMeal(
      {
        id: mealPlan.id,
        date: selectedDate,
        meal_type: selectedMealType,
      },
      {
        onSuccess: () => closeEditMealModal(),
      }
    );
  };

  // Safe handler for formatting dates for display
  const formattedSelectedDate = selectedDate
    ? format(new Date(selectedDate), "PPP")
    : "Pick Any Date";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 p-5 dark:border-zinc-800">
          <div>
            <h3 className="text-base font-bold text-[#173124] dark:text-white">Edit Scheduled Meal</h3>
            <p className="text-xs text-gray-500 line-clamp-1">{mealPlan.recipes?.title || "Recipe"}</p>
          </div>
          <button onClick={closeEditMealModal} className="rounded-full p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          
          {/* Change Date Section */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 dark:text-zinc-300">
                <CalendarIcon size={14} /> Change Date
              </label>

              {/* 📅 Shadcn DatePicker Popover */}
              <Popover>
                <PopoverTrigger >
                  <button type="button" className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-2.5 py-1 text-[11px] font-medium text-emerald-700 hover:bg-emerald-50 dark:border-zinc-700 dark:text-emerald-400">
                    <CalendarIcon size={12} />
                    {formattedSelectedDate}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    mode="single"
                    selected={selectedDate ? new Date(selectedDate) : undefined}
                    onSelect={(date) => {
                      if (date) {
                        // Convert to YYYY-MM-DD format
                        const dateStr = format(date, "yyyy-MM-dd");
                        setEditMealDate(dateStr);
                      }
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Quick 7 Days Buttons (Current Week) */}
            <div className="grid grid-cols-7 gap-1">
              {weekDays.map((d) => (
                <button
                  key={d.dateStr}
                  type="button"
                  onClick={() => setEditMealDate(d.dateStr)}
                  className={`flex flex-col items-center rounded-xl p-2 text-xs font-medium transition ${
                    selectedDate === d.dateStr
                      ? "bg-[#173124] text-white"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  <span className="text-[10px] opacity-75">{d.day}</span>
                  <span className="font-bold">{d.displayDate}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Meal Type Picker */}
          <div>
            <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-gray-700 dark:text-zinc-300">
              <Utensils size={14} /> Change Meal Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {mealTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setEditMealType(type)}
                  className={`rounded-xl border py-2.5 text-xs font-medium transition ${
                    selectedMealType === type
                      ? "border-[#173124] bg-[#173124]/10 text-[#173124] dark:border-emerald-500 dark:text-emerald-400"
                      : "border-gray-200 bg-white text-gray-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 border-t border-gray-100 p-4 dark:border-zinc-800">
          <button type="button" onClick={closeEditMealModal} className="rounded-xl px-4 py-2 text-xs font-semibold text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800">
            Cancel
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={handleUpdate}
            className="flex items-center gap-1.5 rounded-xl bg-[#173124] px-5 py-2 text-xs font-semibold text-white hover:bg-[#12271d] transition disabled:opacity-50"
          >
            {isPending ? <Loader2 size={14} className="animate-spin" /> : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}