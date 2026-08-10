"use client";

import { motion } from "framer-motion";
import PreparationSummary from "./PreparationSummary";
import PreparationStepList from "./PreparationStepList";
import IngredientsChecklist from "./IngredientCheklist";


export default function PreparationSection({ recipeId }: { recipeId: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="mx-auto mt-16 max-w-7xl space-y-10 px-6 lg:px-8"
    >
     
      <PreparationSummary recipeId={recipeId} />
      <IngredientsChecklist recipeId={recipeId} />
      <PreparationStepList recipeId={recipeId} />
    </motion.section>
  );
}