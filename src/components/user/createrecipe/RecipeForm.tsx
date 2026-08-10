"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { supabase } from "@/lib/supabsae.config";
import {
  Sparkles,
  Upload,
  Trash2,
  Eye,
  ChevronDown,
  Loader2,
  X,
  ArrowLeft,
  ArrowRight,
  PlusCircle,
} from "lucide-react";
import { useRecipeStore } from "@/store/useRecipeStore";
import { useCreateRecipe } from "@/hooks/useRecipes";
import { compressImage } from "@/lib/helpers/imageCompressor";

interface RecipeFormProps {
  currentUserId?: string;
}

const DEFAULT_CATEGORIES = [
  "Main Course",
  "Appetizer",
  "Dessert",
  "Side Dish",
  "Beverage",
  "Breakfast",
  "Snack",
  "Soup",
  "Salad",
];

export default function RecipeForm({ currentUserId: initialUserId }: RecipeFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [tagInput, setTagInput] = useState("");
  const [currentUserId, setCurrentUserId] = useState<string | undefined>(initialUserId);
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [customCategory, setCustomCategory] = useState("");

  const createRecipeMutation = useCreateRecipe();
  const isSaving = createRecipeMutation.isPending;
  const savingAsPublished = isSaving && createRecipeMutation.variables?.isPublished === true;
  const savingAsDraft = isSaving && createRecipeMutation.variables?.isPublished === false;

  useEffect(() => {
    async function fetchUser() {
      if (!currentUserId) {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setCurrentUserId(user.id);
        }
      }
    }
    fetchUser();
  }, [currentUserId]);

  const {
    currentStep,
    setStep,
    title,
    description,
    prepTime,
    cookTime,
    servings,
    cuisineType,
    category,
    difficulty,
    calories,
    protein,
    carbs,
    fat,
    tags,
    ingredients,
    methodSteps,
    files,
    previews,
    setField,
    addIngredient,
    updateIngredient,
    removeIngredient,
    addMethodStep,
    updateMethodStep,
    removeMethodStep,
    addTag,
    removeTag,
    addFiles,
    removeFile,
    resetForm,
  } = useRecipeStore();

  const calculateNutritionFromIngredients = () => {
    let estCalories = 0;
    let estProtein = 0;
    let estCarbs = 0;
    let estFat = 0;

    ingredients.forEach((ing) => {
      const rawQty = (ing.quantity || "").toLowerCase().trim();
      const itemLower = (ing.item || "").toLowerCase().trim();

      if (!itemLower) return;

      const matchNum = rawQty.match(/[\d.]+/);
      let num = matchNum ? parseFloat(matchNum[0]) : 1;

      let weightInGrams = num * 100;

      if (rawQty.includes("kg")) {
        weightInGrams = num * 1000;
      } else if (rawQty.includes("g") || rawQty.includes("gm") || rawQty.includes("ml")) {
        weightInGrams = num;
      } else if (rawQty.includes("tbsp") || rawQty.includes("tablespoon")) {
        weightInGrams = num * 15;
      } else if (rawQty.includes("tsp") || rawQty.includes("teaspoon")) {
        weightInGrams = num * 5;
      } else if (rawQty.includes("cup")) {
        weightInGrams = num * 200;
      } else if (rawQty.includes("clove")) {
        weightInGrams = num * 3;
      } else if (rawQty.includes("pinch")) {
        weightInGrams = num * 0.5;
      } else if (rawQty.includes("piece") || rawQty.includes("pc") || rawQty.includes("slice")) {
        weightInGrams = num * 50;
      }

      if (
        itemLower.includes("chicken") ||
        itemLower.includes("mutton") ||
        itemLower.includes("beef") ||
        itemLower.includes("meat")
      ) {
        estCalories += (weightInGrams / 100) * 165;
        estProtein += (weightInGrams / 100) * 31;
        estFat += (weightInGrams / 100) * 3.6;
      } else if (
        itemLower.includes("rice") ||
        itemLower.includes("roti") ||
        itemLower.includes("bread") ||
        itemLower.includes("flour") ||
        itemLower.includes("atta") ||
        itemLower.includes("maida")
      ) {
        estCalories += (weightInGrams / 100) * 130;
        estCarbs += (weightInGrams / 100) * 28;
        estProtein += (weightInGrams / 100) * 2.7;
      } else if (
        itemLower.includes("oil") ||
        itemLower.includes("butter") ||
        itemLower.includes("ghee")
      ) {
        estCalories += (weightInGrams / 100) * 884;
        estFat += (weightInGrams / 100) * 100;
      } else if (itemLower.includes("egg")) {
        const eggCount = matchNum ? parseFloat(matchNum[0]) : 1;
        estCalories += eggCount * 72;
        estProtein += eggCount * 6;
        estFat += eggCount * 5;
      } else if (
        itemLower.includes("garlic") ||
        itemLower.includes("ginger") ||
        itemLower.includes("clove")
      ) {
        estCalories += (weightInGrams / 100) * 149;
        estCarbs += (weightInGrams / 100) * 33;
        estProtein += (weightInGrams / 100) * 6.4;
      } else if (
        itemLower.includes("paneer") ||
        itemLower.includes("cheese") ||
        itemLower.includes("milk")
      ) {
        estCalories += (weightInGrams / 100) * 265;
        estProtein += (weightInGrams / 100) * 18;
        estCarbs += (weightInGrams / 100) * 3.7;
        estFat += (weightInGrams / 100) * 20;
      } else {
        estCalories += (weightInGrams / 100) * 40;
        estCarbs += (weightInGrams / 100) * 8;
        estProtein += (weightInGrams / 100) * 1.5;
      }
    });

    const numServings = Math.max(1, Number(servings) || 1);

    setField("calories", Math.round(estCalories / numServings));
    setField("protein", Math.round(estProtein / numServings));
    setField("carbs", Math.round(estCarbs / numServings));
    setField("fat", Math.round(estFat / numServings));
  };

  useEffect(() => {
    calculateNutritionFromIngredients();
  }, [ingredients, servings]);

  const completeness = useMemo(() => {
    let score = 0;

    if (title?.trim()) score += 15;
    if (description?.trim()) score += 15;
    if (Number(prepTime) > 0) score += 5;
    if (Number(cookTime) > 0) score += 5;
    if (Number(servings) > 0) score += 5;

    if (files.length > 0 || previews.length > 0) score += 15;

    const hasValidIngredient = ingredients.some(
      (i) => i.item?.trim() && i.quantity?.trim()
    );
    if (hasValidIngredient) score += 15;

    const hasValidStep = methodSteps.some((s) => s.description?.trim().length > 0);
    if (hasValidStep) score += 15;

    if (tags.length > 0) score += 5;
    if (category) score += 2.5;
    if (cuisineType) score += 2.5;

    return Math.min(100, Math.round(score));
  }, [
    title,
    description,
    prepTime,
    cookTime,
    servings,
    files,
    previews,
    ingredients,
    methodSteps,
    tags,
    category,
    cuisineType,
  ]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const rawFiles = Array.from(e.target.files);
      const compressedFiles = await Promise.all(
        rawFiles.map((file) => compressImage(file))
      );
      addFiles(compressedFiles);
    }
  };

  const handleCategorySelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val === "OTHER_CUSTOM") {
      setIsCustomCategory(true);
      setField("category", customCategory || "");
    } else {
      setIsCustomCategory(false);
      setField("category", val);
    }
  };

  const handleCustomCategoryInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomCategory(val);
    setField("category", val);
  };

  const handleSubmit = async (isPublished: boolean) => {
    if (!currentUserId) {
      alert("User not authenticated!");
      return;
    }

    if (!category || category.trim() === "") {
      alert("Please select or enter a Category.");
      return;
    }

    createRecipeMutation.mutate(
      {
        userId: currentUserId,
        title,
        description,
        prepTime: Number(prepTime) || 0,
        cookTime: Number(cookTime) || 0,
        servings: Number(servings) || 1,
        difficulty,
        cuisineType,
        category,
        calories: Number(calories) || 0,
        protein: Number(protein) || 0,
        carbs: Number(carbs) || 0,
        fat: Number(fat) || 0,
        tags,
        ingredients,
        methodSteps,
        files,
        isPublished,
      },
      {
        onSuccess: async (res: any) => {
          const recipeId = res?.data?.id || res?.id;

          // Refetch "my-recipes" and "profile" caches together via Promise.all
          if (currentUserId) {
            await Promise.all([
              queryClient.invalidateQueries({
                queryKey: ["my-recipes", currentUserId],
              }),
              queryClient.invalidateQueries({
                queryKey: ["profile", currentUserId],
              }),
            ]);
          }

          resetForm();

          if (isPublished && recipeId) {
            alert(res?.message || "Recipe published successfully!");
            router.push(`/recipe/${recipeId}`);
          } else {
            alert("Recipe saved as draft successfully!");
            router.push("/profile"); // Redirect to profile / my recipes page
          }
        },
        onError: (err: any) => {
          console.error("Mutation Error:", err);
          alert(err.message || "Failed to save recipe");
        },
      }
    );
  };

  const handleAddTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (tagInput.trim()) {
        addTag(tagInput.trim());
        setTagInput("");
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Content &gt; Create Recipe</p>
          <h1 className="text-2xl font-bold text-foreground">New Masterpiece</h1>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-border bg-card p-1 text-xs font-semibold shadow-sm">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={`px-4 py-1.5 rounded-full transition-all ${
              currentStep === 1
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            1. Details
          </button>
          <button
            type="button"
            onClick={() => setStep(2)}
            className={`px-4 py-1.5 rounded-full transition-all ${
              currentStep === 2
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            2. Ingredients
          </button>
          <button
            type="button"
            onClick={() => setStep(3)}
            className={`px-4 py-1.5 rounded-full transition-all ${
              currentStep === 3
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            3. Cooking Steps
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {currentStep === 1 && (
            <>
              <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-foreground">General Information</h3>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:opacity-80"
                  >
                    <Sparkles size={14} /> AI Enhance
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Recipe Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setField("title", e.target.value)}
                    placeholder="e.g., Signature Braised Short Ribs"
                    className="w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Story & Description
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setField("description", e.target.value)}
                    placeholder="Describe the dish..."
                    className="w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">
                      Prep Time (min)
                    </label>
                    <input
                      type="number"
                      value={prepTime}
                      onChange={(e) => setField("prepTime", e.target.value)}
                      placeholder="20"
                      className="w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">
                      Cook Time (min)
                    </label>
                    <input
                      type="number"
                      value={cookTime}
                      onChange={(e) => setField("cookTime", e.target.value)}
                      placeholder="40"
                      className="w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">
                      Servings
                    </label>
                    <input
                      type="number"
                      value={servings}
                      onChange={(e) => setField("servings", e.target.value)}
                      placeholder="2"
                      className="w-full rounded-lg border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm space-y-4">
                <h3 className="font-bold text-foreground">Visual Assets</h3>
                <label className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-muted/30 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary/50 hover:bg-muted/50 transition-colors">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
                    <Upload size={20} />
                  </div>
                  <p className="text-sm font-bold text-foreground">Drag & drop files</p>
                </label>

                <div className="flex items-center gap-3 pt-2 flex-wrap">
                  <AnimatePresence>
                    {previews.map((src, index) => (
                      <motion.div
                        key={src}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="w-20 h-20 rounded-lg overflow-hidden border border-border relative group"
                      >
                        <img src={src} alt="Preview" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="absolute top-1 right-1 bg-destructive text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={12} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </>
          )}

          {currentStep === 2 && (
            <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-foreground">Ingredients</h3>
                <button
                  type="button"
                  onClick={addIngredient}
                  className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-primary/20 transition-colors"
                >
                  + Add Item
                </button>
              </div>

              <div className="space-y-3">
                <AnimatePresence>
                  {ingredients.map((ing, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-3"
                    >
                      <input
                        type="text"
                        placeholder="Quantity (e.g. 200g)"
                        value={ing.quantity}
                        onChange={(e) => updateIngredient(idx, "quantity", e.target.value)}
                        className="w-32 rounded-lg border border-input bg-background p-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                      <input
                        type="text"
                        placeholder="Item (e.g. Chicken Breast)"
                        value={ing.item}
                        onChange={(e) => updateIngredient(idx, "item", e.target.value)}
                        className="flex-1 rounded-lg border border-input bg-background p-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                      <button
                        type="button"
                        onClick={() => removeIngredient(idx)}
                        className="text-destructive hover:text-destructive/80"
                      >
                        <Trash2 size={16} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-foreground">Cooking Steps & Timers</h3>
                <button
                  type="button"
                  onClick={addMethodStep}
                  className="bg-primary/10 text-primary px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-primary/20 transition-colors"
                >
                  + Add Step
                </button>
              </div>

              <div className="space-y-4">
                {methodSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3 items-start bg-muted/50 p-4 rounded-xl border border-border"
                  >
                    <span className="w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold mt-1 shrink-0">
                      {idx + 1}
                    </span>

                    <div className="flex-1 space-y-2">
                      <textarea
                        rows={2}
                        value={step.description || ""}
                        onChange={(e) =>
                          updateMethodStep(idx, "description", e.target.value)
                        }
                        placeholder={`Step ${idx + 1} instruction...`}
                        className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />

                      <div className="flex items-center gap-2">
                        <label className="text-xs font-semibold text-muted-foreground">
                          Duration (Minutes):
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={step.duration || ""}
                          onChange={(e) =>
                            updateMethodStep(idx, "duration", Number(e.target.value))
                          }
                          placeholder="e.g. 15"
                          className="w-24 rounded-lg border border-input bg-background p-1.5 text-xs text-center text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium"
                        />
                        <span className="text-xs text-muted-foreground">min</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeMethodStep(idx)}
                      className="text-destructive hover:text-destructive/80 pt-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between items-center pt-2">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={() => setStep(currentStep - 1)}
                className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft size={14} /> Back
              </button>
            )}
            {currentStep < 3 && (
              <button
                type="button"
                onClick={() => setStep(currentStep + 1)}
                className="ml-auto flex items-center gap-1.5 text-xs font-bold bg-primary text-primary-foreground px-5 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Next <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye size={18} className="text-primary" />
                <h3 className="font-bold text-sm">Publishing Status</h3>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-muted-foreground mb-2">
                <span>Completeness</span>
                <span>{completeness}%</span>
              </div>
              <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-300"
                  style={{ width: `${completeness}%` }}
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => handleSubmit(true)}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {savingAsPublished && (
                  <Loader2 className="animate-spin" size={14} />
                )}
                Publish Recipe
              </button>

              <button
                type="button"
                disabled={isSaving}
                onClick={() => handleSubmit(false)}
                className="w-full text-xs font-medium text-muted-foreground hover:text-foreground py-1 flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {savingAsDraft && (
                  <Loader2 className="animate-spin" size={14} />
                )}
                Save as Draft
              </button>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-foreground">
                  Nutrition Facts (per serving)
                </span>
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <Sparkles size={10} /> AI POWERED
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="bg-muted/50 border border-border p-2.5 rounded-xl">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase">
                    Calories
                  </p>
                  <input
                    type="number"
                    value={calories}
                    onChange={(e) => setField("calories", e.target.value)}
                    className="w-full bg-transparent text-center text-base font-bold text-foreground focus:outline-none"
                    placeholder="0"
                  />
                  <span className="text-[10px] text-muted-foreground">kcal</span>
                </div>

                <div className="bg-muted/50 border border-border p-2.5 rounded-xl">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase">
                    Protein
                  </p>
                  <input
                    type="number"
                    value={protein}
                    onChange={(e) => setField("protein", e.target.value)}
                    className="w-full bg-transparent text-center text-base font-bold text-foreground focus:outline-none"
                    placeholder="0"
                  />
                  <span className="text-[10px] text-muted-foreground">g</span>
                </div>

                <div className="bg-muted/50 border border-border p-2.5 rounded-xl">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase">
                    Carbs
                  </p>
                  <input
                    type="number"
                    value={carbs}
                    onChange={(e) => setField("carbs", e.target.value)}
                    className="w-full bg-transparent text-center text-base font-bold text-foreground focus:outline-none"
                    placeholder="0"
                  />
                  <span className="text-[10px] text-muted-foreground">g</span>
                </div>

                <div className="bg-muted/50 border border-border p-2.5 rounded-xl">
                  <p className="text-[10px] text-muted-foreground font-bold uppercase">
                    Fat
                  </p>
                  <input
                    type="number"
                    value={fat}
                    onChange={(e) => setField("fat", e.target.value)}
                    className="w-full bg-transparent text-center text-base font-bold text-foreground focus:outline-none"
                    placeholder="0"
                  />
                  <span className="text-[10px] text-muted-foreground">g</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm space-y-4">
            <h3 className="font-bold text-foreground">Classifications</h3>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-muted-foreground">
                  Category
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomCategory(!isCustomCategory);
                    if (!isCustomCategory) setField("category", customCategory);
                    else setField("category", DEFAULT_CATEGORIES[0]);
                  }}
                  className="text-[11px] text-primary hover:underline flex items-center gap-1 font-medium"
                >
                  <PlusCircle size={12} />
                  {isCustomCategory ? "Select Pre-defined" : "+ Add Custom"}
                </button>
              </div>

              {!isCustomCategory ? (
                <div className="relative">
                  <select
                    value={DEFAULT_CATEGORIES.includes(category) ? category : "OTHER_CUSTOM"}
                    onChange={handleCategorySelectChange}
                    className="w-full rounded-lg border border-input bg-background p-2.5 text-sm appearance-none pr-8 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    <option value="" disabled>
                      Select Category
                    </option>
                    {DEFAULT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                    <option value="OTHER_CUSTOM">+ Other / Add Custom Category</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                  />
                </div>
              ) : (
                <input
                  type="text"
                  value={customCategory}
                  onChange={handleCustomCategoryInput}
                  placeholder="Enter custom category name..."
                  className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">
                Difficulty
              </label>
              <div className="relative">
                <select
                  value={difficulty}
                  onChange={(e) => setField("difficulty", e.target.value)}
                  className="w-full rounded-lg border border-input bg-background p-2.5 text-sm appearance-none pr-8 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">
                Cuisine Type
              </label>
              <div className="relative">
                <select
                  value={cuisineType}
                  onChange={(e) => setField("cuisineType", e.target.value)}
                  className="w-full rounded-lg border border-input bg-background p-2.5 text-sm appearance-none pr-8 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="Bengali / Indian">Bengali / Indian</option>
                  <option value="Italian">Italian</option>
                  <option value="Asian Fusion">Asian Fusion</option>
                  <option value="American">American</option>
                  <option value="Thai">Thai</option>
                  <option value="Mexican">Mexican</option>
                  <option value="French">French</option>
                  <option value="Chinese">Chinese</option>
                  <option value="Modern European">Modern European</option>
                </select>
                <ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">
                Tags
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-secondary text-secondary-foreground text-xs px-2.5 py-1 rounded-md font-medium flex items-center gap-1"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-destructive font-bold ml-1"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTagKeyDown}
                placeholder="Press Enter to add tags..."
                className="w-full rounded-lg border border-input bg-background p-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}