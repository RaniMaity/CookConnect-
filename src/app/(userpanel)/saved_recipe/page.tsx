import SavedRecipes from "@/components/profile/savedrecipe/SavedRecipes";

export default function SavedRecipePage() {
  return (
    <main className="min-h-screen bg-background py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SavedRecipes />
      </div>
    </main>
  );
}
