"use client";

import { Accordion, AccordionItem } from "@/components/ui/accordion";
import PreparationStepCard from "./PreparationStepCard";
import { useGetRecipeById } from "@/hooks/useRecipes";


export default function PreparationStepList({ recipeId }: { recipeId: string }) {
  const { data: recipe } = useGetRecipeById(recipeId);
  const steps = recipe?.steps || [];

  if (!steps || steps.length === 0) {
    return (
      <section className="space-y-4 rounded-3xl border bg-card p-6 text-center shadow-sm">
        <h2 className="text-xl font-semibold">Cooking Steps</h2>
        <p className="text-sm text-muted-foreground">
          No cooking steps provided for this recipe yet.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
          Cooking Steps
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Follow each step carefully for the best result.
        </p>
      </div>

      <Accordion
        {...({
          defaultValue: ["step-0"],
          className: "space-y-4",
        } as any)}
      >
        {steps.map((step: any, index: number) => (
          <AccordionItem
            key={index}
            value={`step-${index}`}
            className="border-0"
          >
            <PreparationStepCard step={step} index={index} />
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}