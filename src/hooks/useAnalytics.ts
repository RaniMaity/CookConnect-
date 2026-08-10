import { useQuery } from "@tanstack/react-query";
import { getAnalyticsData, AnalyticsFilters } from "@/services/analytics.service";

export const useAnalytics = (filters: AnalyticsFilters) => {
  return useQuery({
    queryKey: ["admin-analytics", filters.timeRange],
    queryFn: () => getAnalyticsData(filters),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};