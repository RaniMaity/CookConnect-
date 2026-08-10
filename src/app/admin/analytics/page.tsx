"use client";

import { useState } from "react";
import { Loader2, Download, BarChart3 } from "lucide-react";
import { toast } from "sonner";

import { AdminLoading, AdminPage, AdminPageHeader } from "@/components/admin/common/AdminShell";
import AnalyticsKpis from "@/components/admin/analytics/AnalyticsKpis";
import AnalyticsChartsSection from "@/components/admin/analytics/AnalyticsChartsSection";
import TopRecipesTable from "@/components/admin/analytics/TopRecipesTable";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function AdminAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d");
  const { data, isLoading } = useAnalytics({ timeRange });

  const handleExportCSV = () => {
    if (!data?.topPerformingRecipes) return;

    const headers = ["ID", "Title", "Views", "Likes", "Bookmarks", "Comments", "Rating"];
    const rows = data.topPerformingRecipes.map((recipe) => [
      recipe.id,
      `"${recipe.title}"`,
      recipe.views,
      recipe.likes,
      recipe.bookmarks,
      recipe.comments,
      recipe.rating,
    ]);

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `analytics-report-${timeRange}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Analytics report downloaded successfully!");
  };

  if (isLoading) return <AdminLoading />;

  return (
    <AdminPage>
      <AdminPageHeader
        title="Detailed Analytics"
        description="Deep dive into user growth, recipe performance, engagement trends and cuisine distribution."
        badge={
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <BarChart3 size={13} />
            Platform Metrics
          </div>
        }
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="h-10 rounded-xl border border-border bg-card px-4 text-xs font-medium text-foreground outline-none cursor-pointer shadow-sm"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="1yr">Last 1 Year</option>
            </select>

            <button
              onClick={handleExportCSV}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-xs font-semibold text-primary-foreground shadow transition hover:opacity-90 cursor-pointer"
            >
              <Download size={15} />
              Export Report (.csv)
            </button>
          </div>
        }
      />

      <AnalyticsKpis kpis={data?.kpis} />
      <AnalyticsChartsSection
        engagementTrend={data?.engagementTrend ?? []}
        userGrowth={data?.userGrowth ?? []}
        cuisineDistribution={data?.cuisineDistribution ?? []}
        recipeStatus={data?.recipeStatus ?? []}
      />
      <TopRecipesTable recipes={data?.topPerformingRecipes ?? []} />
    </AdminPage>
  );
}
