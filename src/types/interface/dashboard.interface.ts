export interface DashboardStats {
  totalUsers: number;
  totalRecipes: number;
  publishedRecipes: number;
  totalComments: number;
}

export interface DashboardChartItem {
  day: string;
  views: number;
  saves: number;
}

export interface CuisineAnalytics {
  cuisine: string;
  recipes: number;
}

export interface RecentActivity {
  id: string;
  type: "USER" | "RECIPE" | "COMMENT";
  title: string;
  subtitle: string;
  created_at: string;
  image?: string | null;
}

export interface DashboardResponse {
  stats: DashboardStats;
  chart: DashboardChartItem[];
  cuisines: CuisineAnalytics[];
  activities: RecentActivity[];
}