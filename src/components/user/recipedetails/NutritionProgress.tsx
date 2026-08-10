"use client";

import {
  PackageCheck,
  Flame,
  Beef,
  Wheat,
  Droplets,
} from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { useGetRecipeById } from "@/hooks/useRecipes";

import styles from "@/styles/HeroSection.module.css";

interface NutritionProgressProps {
  recipeId: string;
}

export default function NutritionProgress({
  recipeId,
}: NutritionProgressProps) {
  const { data: recipe, isPending } =
    useGetRecipeById(recipeId);

  if (isPending) {
    return (
      <div
        className={`${styles.nutritionCard} animate-pulse`}
      />
    );
  }

  if (!recipe) return null;

  const nutrition = [
    {
      title: "Calories",
      value: recipe.calories ?? 0,
      unit: "kcal",
      progress: Math.min((recipe.calories ?? 0) / 800 * 100, 100),
      className: styles.progressBar,
      icon: <Flame size={16} />,
    },
    {
      title: "Protein",
      value: recipe.protein ?? 0,
      unit: "g",
      progress: Math.min((recipe.protein ?? 0) / 50 * 100, 100),
      className: styles.orangeBar,
      icon: <Beef size={16} />,
    },
    {
      title: "Carbs",
      value: recipe.carbs ?? 0,
      unit: "g",
      progress: Math.min((recipe.carbs ?? 0) / 300 * 100, 100),
      className: styles.brownBar,
      icon: <Wheat size={16} />,
    },
    {
      title: "Fat",
      value: recipe.fat ?? 0,
      unit: "g",
      progress: Math.min((recipe.fat ?? 0) / 70 * 100, 100),
      className: styles.grayBar,
      icon: <Droplets size={16} />,
    },
  ];

  return (
    <aside className={styles.nutritionCard}>
      <div className={styles.nutritionHeader}>
        <h3>Nutrition Facts</h3>

        <PackageCheck size={22} />
      </div>

      {nutrition.map((item) => (
        <div
          key={item.title}
          className={styles.progressItem}
        >
          <div className={styles.progressTop}>
            <span className="flex items-center gap-2">
              {item.icon}
              {item.title}
            </span>

            <strong>
              {item.value} {item.unit}
            </strong>
          </div>

          <Progress
            value={item.progress}
            className={item.className}
          />
        </div>
      ))}

      <div className={styles.inventoryBox}>
        <div className={styles.inventoryIcon}>
          <PackageCheck size={22} />
        </div>

        <div>
          <h4>Kitchen Ready</h4>

          <p>
            All ingredients and nutrition values are
            dynamically loaded from this recipe.
          </p>
        </div>
      </div>
    </aside>
  );
}