import { supabase } from "@/lib/supabsae.config";
import { format, subDays } from "date-fns";

export interface DashboardStats {
  totalRecipes: number;
  activeUsers: number;
  totalLikes: number;
  totalComments: number;
  growth: {
    recipes: string;
    users: string;
    likes: string;
    comments: string;
  };
}

export interface DashboardChartPoint {
  day: string;
  likes: number;
  comments: number;
}

export interface DashboardCuisine {
  id: number;
  name: string;
  recipes: number;
  progress: number;
  color: string;
}

export interface DashboardTopRecipe {
  id: string;
  title: string;
  image?: string | null;
  views: number;
  likes: number;
  comments: number;
  rating: string;
}

export interface DashboardActivity {
  id: string;
  title: string;
  subtitle: string;
  created_at: string;
  image?: string | null;
  type: string;
  color: string;
}

function formatGrowth(recent: number, previous: number) {
  if (previous === 0) {
    return recent > 0 ? "+100%" : "0%";
  }

  const change = ((recent - previous) / previous) * 100;
  const prefix = change > 0 ? "+" : "";
  return `${prefix}${change.toFixed(1)}%`;
}

async function countRowsInRange(
  table: string,
  start: Date,
  end?: Date
) {
  let query = supabase
    .from(table)
    .select("*", { count: "exact", head: true })
    .gte("created_at", start.toISOString());

  if (end) {
    query = query.lt("created_at", end.toISOString());
  }

  const { count, error } = await query;
  if (error) throw error;

  return count ?? 0;
}

async function getMonthlyGrowth(table: string) {
  const now = new Date();
  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const [recent, previous] = await Promise.all([
    countRowsInRange(table, thisMonthStart),
    countRowsInRange(table, lastMonthStart, thisMonthStart),
  ]);

  return formatGrowth(recent, previous);
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const [
    { count: totalRecipes },
    { count: activeUsers },
    { count: totalLikes },
    { count: totalComments },
    recipeGrowth,
    userGrowth,
    likeGrowth,
    commentGrowth,
  ] = await Promise.all([
    supabase.from("recipes").select("*", { count: "exact", head: true }),
    supabase
      .from("users")
      .select("*", { count: "exact", head: true })
      .eq("is_blocked", false),
    supabase.from("recipe_likes").select("*", { count: "exact", head: true }),
    supabase.from("recipe_reviews").select("*", { count: "exact", head: true }),
    getMonthlyGrowth("recipes"),
    getMonthlyGrowth("users"),
    getMonthlyGrowth("recipe_likes"),
    getMonthlyGrowth("recipe_reviews"),
  ]);

  return {
    totalRecipes: totalRecipes ?? 0,
    activeUsers: activeUsers ?? 0,
    totalLikes: totalLikes ?? 0,
    totalComments: totalComments ?? 0,
    growth: {
      recipes: recipeGrowth,
      users: userGrowth,
      likes: likeGrowth,
      comments: commentGrowth,
    },
  };
};

export const getDashboardChart = async (): Promise<DashboardChartPoint[]> => {
  const days = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    return {
      dateStr: format(date, "yyyy-MM-dd"),
      day: format(date, "EEE"),
      likes: 0,
      comments: 0,
    };
  });

  const startDate = days[0].dateStr;

  const [{ data: likesData }, { data: commentsData }] = await Promise.all([
    supabase.from("recipe_likes").select("created_at").gte("created_at", startDate),
    supabase.from("recipe_reviews").select("created_at").gte("created_at", startDate),
  ]);

  return days.map((day) => ({
    day: day.day,
    likes: likesData?.filter((row) => row.created_at?.startsWith(day.dateStr)).length ?? 0,
    comments:
      commentsData?.filter((row) => row.created_at?.startsWith(day.dateStr)).length ?? 0,
  }));
};

export const getCuisineProgress = async (): Promise<DashboardCuisine[]> => {
  const { data, error } = await supabase.from("recipes").select("cuisine_type");
  if (error) throw error;

  const counts: Record<string, number> = {};

  data?.forEach((recipe) => {
    const name = recipe.cuisine_type?.trim() || "General";
    counts[name] = (counts[name] || 0) + 1;
  });

  const topCuisines = Object.entries(counts)
    .map(([name, recipes]) => ({ name, recipes }))
    .sort((a, b) => b.recipes - a.recipes)
    .slice(0, 4);

  const maxCount = topCuisines[0]?.recipes || 1;
  const colors = ["#173124", "#6B3E12", "#C76D1F", "#45685A"];

  return topCuisines.map((item, index) => ({
    id: index + 1,
    name: item.name,
    recipes: item.recipes,
    progress: Math.round((item.recipes / maxCount) * 100),
    color: colors[index % colors.length],
  }));
};

export const getTopRecipes = async (): Promise<DashboardTopRecipe[]> => {
  const { data: recipes, error } = await supabase
    .from("recipes")
    .select("id, title, image_url")
    .eq("publishing_status", "published")
    .order("created_at", { ascending: false })
    .limit(12);

  if (error) throw error;
  if (!recipes?.length) return [];

  const recipesWithStats = await Promise.all(
    recipes.map(async (recipe) => {
      const [{ count: views }, { count: likes }, { count: comments }, { data: reviews }] =
        await Promise.all([
          supabase
            .from("recipe_views")
            .select("*", { count: "exact", head: true })
            .eq("recipe_id", recipe.id),
          supabase
            .from("recipe_likes")
            .select("*", { count: "exact", head: true })
            .eq("recipe_id", recipe.id),
          supabase
            .from("recipe_reviews")
            .select("*", { count: "exact", head: true })
            .eq("recipe_id", recipe.id),
          supabase.from("recipe_reviews").select("rating").eq("recipe_id", recipe.id),
        ]);

      const ratingTotal = reviews?.reduce((sum, item) => sum + (item.rating || 0), 0) ?? 0;
      const rating =
        reviews && reviews.length > 0
          ? (ratingTotal / reviews.length).toFixed(1)
          : "—";

      return {
        id: recipe.id,
        title: recipe.title || "Untitled",
        image: recipe.image_url,
        views: views ?? 0,
        likes: likes ?? 0,
        comments: comments ?? 0,
        rating,
      };
    })
  );

  return recipesWithStats
    .sort((a, b) => b.likes + b.comments - (a.likes + a.comments))
    .slice(0, 3);
};

export const getRecentActivities = async (): Promise<DashboardActivity[]> => {
  const [{ data: recipes }, { data: reviews }, { data: users }, { data: likes }] =
    await Promise.all([
      supabase
        .from("recipes")
        .select("id, title, created_at, image_url")
        .order("created_at", { ascending: false })
        .limit(2),
      supabase
        .from("recipe_reviews")
        .select("id, rating, created_at, recipes(title)")
        .order("created_at", { ascending: false })
        .limit(2),
      supabase
        .from("users")
        .select("id, name, created_at")
        .order("created_at", { ascending: false })
        .limit(2),
      supabase
        .from("recipe_likes")
        .select("id, created_at, recipes(title)")
        .order("created_at", { ascending: false })
        .limit(2),
    ]);

  const activities: DashboardActivity[] = [];

  recipes?.forEach((recipe) => {
    activities.push({
      id: `recipe-${recipe.id}`,
      title: `${recipe.title} published`,
      subtitle: "New recipe added to the platform",
      created_at: recipe.created_at,
      image: recipe.image_url,
      type: "recipe",
      color: "bg-emerald-100 text-emerald-700",
    });
  });

  users?.forEach((user) => {
    activities.push({
      id: `user-${user.id}`,
      title: `${user.name || "User"} joined`,
      subtitle: "Registered as a platform member",
      created_at: user.created_at,
      type: "user",
      color: "bg-orange-100 text-orange-600",
    });
  });

  reviews?.forEach((review: any) => {
    activities.push({
      id: `review-${review.id}`,
      title: `${review.recipes?.title || "Recipe"} reviewed`,
      subtitle: `Received a ${review.rating} star review`,
      created_at: review.created_at,
      type: "review",
      color: "bg-amber-100 text-amber-700",
    });
  });

  likes?.forEach((like: any) => {
    activities.push({
      id: `like-${like.id}`,
      title: `${like.recipes?.title || "Recipe"} liked`,
      subtitle: "Someone liked this recipe",
      created_at: like.created_at,
      type: "like",
      color: "bg-rose-100 text-rose-700",
    });
  });

  return activities
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);
};
