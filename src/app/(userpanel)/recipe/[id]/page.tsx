import { notFound } from "next/navigation";

import { getRecipeByIdSupabaseFn } from "@/services/recipe.service";
import ReviewsSection from "@/components/user/recipedetails/ReviewSection";
import PreparationSection from "@/components/user/recipedetails/prepare/PreparationSection";
import HeroSection from "@/components/user/recipedetails/HeroSection";

interface RecipeDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function RecipeDetailsPage({
  params,
}: RecipeDetailsPageProps) {
  const { id } = await params;

  const recipe = await getRecipeByIdSupabaseFn(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="container mx-auto space-y-14 py-10">
      <HeroSection recipeId={id} />
      <PreparationSection recipeId={id} />
      <ReviewsSection recipeId={id} />
    </main>
  );
}
