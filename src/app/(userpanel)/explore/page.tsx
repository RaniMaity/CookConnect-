import ExploreRecipes from "@/components/user/explore/ExploreRecipes";
import RecipeFilter from "@/components/user/explore/RecipeFilter"; // ✅ Import filter component
import TopRatedRecipes from "@/components/user/explore/TopRatedRecipes";
// import TrendingRecipes from "@/components/user/explore/TrendingRecipes";

export default function ExplorePage() {
  return (
    <main className="min-h-screen bg-background py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* 1. Filter Section (Sticky Bar) */}
        <TopRatedRecipes/>

        {/* 2. Trending Recipes Hero Section */}
      
          <RecipeFilter />

        {/* 3. All Explore Recipes Section */}
        <ExploreRecipes />
      </div>
    </main>
  );
}