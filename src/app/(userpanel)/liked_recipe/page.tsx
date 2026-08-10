import LikedRecipes from "@/components/profile/likedrecipe/LikedRecipes";

export default function LikedRecipePage() {
  return (
    <main className="min-h-screen bg-background py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LikedRecipes />
      </div>
    </main>
  );
}
