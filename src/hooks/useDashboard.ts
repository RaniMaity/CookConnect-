import { useQuery } from "@tanstack/react-query";
import {
  getDashboardStats,
  getDashboardChart,
  getCuisineProgress,
  getTopRecipes,
  getRecentActivities,
} from "@/services/dashboard.service";

const queryOptions = {
  staleTime: 1000 * 60 * 5,
  refetchOnWindowFocus: false,
};

export const useDashboard = () => {
  const statsQuery = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getDashboardStats,
    ...queryOptions,
  });

  const chartQuery = useQuery({
    queryKey: ["dashboard-chart"],
    queryFn: getDashboardChart,
    ...queryOptions,
  });

  const cuisinesQuery = useQuery({
    queryKey: ["dashboard-cuisines"],
    queryFn: getCuisineProgress,
    ...queryOptions,
  });

  const topRecipesQuery = useQuery({
    queryKey: ["dashboard-top-recipes"],
    queryFn: getTopRecipes,
    ...queryOptions,
  });

  const activitiesQuery = useQuery({
    queryKey: ["dashboard-activities"],
    queryFn: getRecentActivities,
    ...queryOptions,
  });

  return {
    stats: statsQuery.data,
    chart: chartQuery.data ?? [],
    cuisines: cuisinesQuery.data ?? [],
    topRecipes: topRecipesQuery.data ?? [],
    activities: activitiesQuery.data ?? [],
    isLoading:
      statsQuery.isLoading ||
      chartQuery.isLoading ||
      cuisinesQuery.isLoading ||
      topRecipesQuery.isLoading ||
      activitiesQuery.isLoading,
  };
};
