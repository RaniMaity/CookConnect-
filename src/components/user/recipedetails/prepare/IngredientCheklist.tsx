"use client";

import { useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useGetRecipeById } from "@/hooks/useRecipes";


export default function IngredientsChecklist({ recipeId }: { recipeId: string }) {

  const { data: recipe } = useGetRecipeById(recipeId);
  const ingredients = recipe?.ingredients || [];


  const [checkedIndices, setCheckedIndices] = useState<Set<number>>(new Set());

  
  const toggleCheck = useCallback((index: number) => {
    setCheckedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }, []);

 
  const completed = checkedIndices.size;
  const progress = useMemo(() => {
    return ingredients.length === 0 ? 0 : (completed / ingredients.length) * 100;
  }, [completed, ingredients.length]);

  return (
    <section className="rounded-3xl border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Ingredients</h2>
          <p className="mt-1 text-sm text-muted-foreground">Gather everything before cooking.</p>
        </div>
        <Badge variant="secondary" className="rounded-full">
          {ingredients.length} Items
        </Badge>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex justify-between text-sm">
          <span>Checklist</span>
          <span>
            {completed}/{ingredients.length}
          </span>
        </div>
        <Progress value={progress} />
      </div>

      <div className="mt-6 space-y-3">
        {ingredients.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">No ingredients listed for this recipe.</p>
        ) : (
          ingredients.map((ingredient: any, idx: number) => {
            const itemName = ingredient.item || ingredient.name || "Ingredient Item";
            const isChecked = checkedIndices.has(idx);

            return (
              <motion.div
                key={idx}
                whileHover={{ y: -2 }}
                onClick={() => toggleCheck(idx)}
                className="flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition-colors hover:bg-muted/40"
              >
                <div className="flex items-center gap-3">
                  <Checkbox checked={isChecked} onCheckedChange={() => toggleCheck(idx)} />
                  <div>
                    <p className={`font-medium ${isChecked ? "line-through text-muted-foreground" : ""}`}>
                      {itemName}
                    </p>
                    <p className="text-sm text-muted-foreground">{ingredient.quantity}</p>
                  </div>
                </div>
                {isChecked && <Check size={18} className="text-green-600" />}
              </motion.div>
            );
          })
        )}
      </div>
    </section>
  );
}