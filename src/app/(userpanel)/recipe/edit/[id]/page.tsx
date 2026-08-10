"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft, Plus, Trash2, Save } from "lucide-react";
import { supabase } from "@/lib/supabsae.config";

interface EditRecipePageProps {
  params: Promise<{ id: string }>;
}

export default function EditRecipePage({ params }: EditRecipePageProps) {
  const { id } = use(params);
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Form States
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [prepTime, setPrepTime] = useState<number | string>("");
  const [cookTime, setCookTime] = useState<number | string>("");
  const [servings, setServings] = useState<number | string>("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [cuisineType, setCuisineType] = useState("");
  const [category, setCategory] = useState("");
  const [publishingStatus, setPublishingStatus] = useState("published");

  // Nutrition States
  const [calories, setCalories] = useState<number | string>("");
  const [protein, setProtein] = useState<number | string>("");
  const [carbs, setCarbs] = useState<number | string>("");
  const [fat, setFat] = useState<number | string>("");

  // Dynamic Array States
  const [ingredients, setIngredients] = useState<{ quantity: string; item: string }[]>([]);
  const [steps, setSteps] = useState<{ description: string; duration: number }[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  // 1. Fetch Existing Recipe Data
  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);

        const { data: authData } = await supabase.auth.getUser();
        if (!authData?.user) {
          alert("Please login first to edit your recipe.");
          router.push("/login");
          return;
        }

        const { data, error } = await supabase
          .from("recipes")
          .select("*")
          .eq("id", id)
          .single();

        if (error || !data) {
          alert("Recipe not found!");
          router.push("/explore");
          return;
        }

        // Author/Owner Verification Check
        if (data.user_id !== authData.user.id) {
          alert("You do not have permission to edit this recipe!");
          router.push(`/recipe/${id}`);
          return;
        }

        // Fill Form Values
        setTitle(data.title || "");
        setDescription(data.description || "");
        setPrepTime(data.prep_time_min ?? "");
        setCookTime(data.cook_time_min ?? "");
        setServings(data.servings ?? "");
        setDifficulty(data.difficulty || "Medium");
        setCuisineType(data.cuisine_type || "");
        setCategory(data.category || "");
        setPublishingStatus(data.publishing_status || "published");

        setCalories(data.calories ?? "");
        setProtein(data.protein ?? "");
        setCarbs(data.carbs ?? "");
        setFat(data.fat ?? "");

        setIngredients(data.ingredients || []);
        setSteps(data.steps || []);
        setTags(data.tags || []);
      } catch (err: any) {
        console.error("Error fetching recipe:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchRecipe();
  }, [id, router]);

  // Handle Dynamic Ingredients
  const handleIngredientChange = (index: number, field: "quantity" | "item", value: string) => {
    const updated = [...ingredients];
    updated[index][field] = value;
    setIngredients(updated);
  };

  const addIngredient = () => {
    setIngredients([...ingredients, { quantity: "", item: "" }]);
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  // Handle Dynamic Steps
  const handleStepChange = (index: number, field: "description" | "duration", value: any) => {
    const updated = [...steps];
    updated[index] = { ...updated[index], [field]: value };
    setSteps(updated);
  };

  const addStep = () => {
    setSteps([...steps, { description: "", duration: 5 }]);
  };

  const removeStep = (index: number) => {
    setSteps(steps.filter((_, i) => i !== index));
  };

  // 🟢 Handle Dynamic Tags (Fixed Type & Function)
  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  // 2. Submit Updated Recipe
  const handleUpdateRecipe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setUpdating(true);

      const { error } = await supabase
        .from("recipes")
        .update({
          title,
          description,
          prep_time_min: prepTime ? Number(prepTime) : 0,
          cook_time_min: cookTime ? Number(cookTime) : 0,
          servings: servings ? Number(servings) : 1,
          difficulty,
          cuisine_type: cuisineType,
          category,
          publishing_status: publishingStatus,
          calories: calories ? Number(calories) : 0,
          protein: protein ? Number(protein) : 0,
          carbs: carbs ? Number(carbs) : 0,
          fat: fat ? Number(fat) : 0,
          ingredients,
          steps,
          tags,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id);

      if (error) throw error;

      alert("Recipe updated successfully!");
      router.push(`/recipe/${id}`);
      router.refresh();
    } catch (err: any) {
      alert("Failed to update recipe: " + err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={36} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
      <button
        type="button"
        onClick={() => router.push(`/recipe/${id}`)}
        className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-all"
      >
        <ArrowLeft size={16} /> Back to Recipe Details
      </button>

      <div className="border-b border-border pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Edit Recipe</h1>
          <p className="text-xs text-muted-foreground">Update your recipe information and instructions.</p>
        </div>
      </div>

      <form onSubmit={handleUpdateRecipe} className="space-y-6">
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm space-y-4">
          <h2 className="font-bold text-foreground text-sm border-b border-border pb-2">General Information</h2>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Recipe Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-input bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Prep Time (min)</label>
              <input
                type="number"
                value={prepTime}
                onChange={(e) => setPrepTime(e.target.value)}
                className="w-full rounded-xl border border-input bg-background p-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Cook Time (min)</label>
              <input
                type="number"
                value={cookTime}
                onChange={(e) => setCookTime(e.target.value)}
                className="w-full rounded-xl border border-input bg-background p-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Servings</label>
              <input
                type="number"
                value={servings}
                onChange={(e) => setServings(e.target.value)}
                className="w-full rounded-xl border border-input bg-background p-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full rounded-xl border border-input bg-background p-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm space-y-4">
          <h2 className="font-bold text-foreground text-sm border-b border-border pb-2">Classification & Tags</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-input bg-background p-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Cuisine Type</label>
              <input
                type="text"
                value={cuisineType}
                onChange={(e) => setCuisineType(e.target.value)}
                className="w-full rounded-xl border border-input bg-background p-2.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground mb-1">Tags (Press Enter to add)</label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {tags.map((tag) => (
                <span key={tag} className="bg-secondary text-secondary-foreground text-xs px-2.5 py-1 rounded-lg font-medium flex items-center gap-1">
                  #{tag}
                  <button type="button" onClick={() => removeTag(tag)} className="hover:text-destructive font-bold ml-1">×</button>
                </span>
              ))}
            </div>
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              placeholder="Add tag and press Enter"
              className="w-full rounded-xl border border-input bg-background p-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-border pb-2">
            <h2 className="font-bold text-foreground text-sm">Ingredients</h2>
            <button type="button" onClick={addIngredient} className="text-xs text-primary font-bold flex items-center gap-1 hover:underline">
              <Plus size={14} /> Add Item
            </button>
          </div>

          <div className="space-y-3">
            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder="Quantity (e.g. 200g)"
                  value={ing.quantity}
                  onChange={(e) => handleIngredientChange(idx, "quantity", e.target.value)}
                  className="w-32 rounded-xl border border-input bg-background p-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <input
                  type="text"
                  placeholder="Ingredient name"
                  value={ing.item}
                  onChange={(e) => handleIngredientChange(idx, "item", e.target.value)}
                  className="flex-1 rounded-xl border border-input bg-background p-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <button type="button" onClick={() => removeIngredient(idx)} className="text-destructive hover:text-destructive/80 p-1">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-border pb-2">
            <h2 className="font-bold text-foreground text-sm">Cooking Steps</h2>
            <button type="button" onClick={addStep} className="text-xs text-primary font-bold flex items-center gap-1 hover:underline">
              <Plus size={14} /> Add Step
            </button>
          </div>

          <div className="space-y-3">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-3 items-start bg-muted/50 p-3 rounded-xl border border-border">
                <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-1">
                  {idx + 1}
                </span>
                <div className="flex-1 space-y-2">
                  <textarea
                    rows={2}
                    placeholder={`Step ${idx + 1} instructions...`}
                    value={step.description}
                    onChange={(e) => handleStepChange(idx, "description", e.target.value)}
                    className="w-full rounded-lg border border-input bg-background p-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>Duration:</span>
                    <input
                      type="number"
                      value={step.duration}
                      onChange={(e) => handleStepChange(idx, "duration", Number(e.target.value))}
                      className="w-20 rounded border border-input bg-background p-1 text-center text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                    <span>mins</span>
                  </div>
                </div>
                <button type="button" onClick={() => removeStep(idx)} className="text-destructive hover:text-destructive/80 p-1">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => router.push(`/recipe/${id}`)}
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-muted-foreground hover:bg-muted transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={updating}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-primary/90 transition-all disabled:opacity-50"
          >
            {updating ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />}
            {updating ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}