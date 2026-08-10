"use client";

import Link from "next/link";
import { BookOpen, Users, Heart, MessageSquare, BarChart3 } from "lucide-react";

import { AdminLoading, AdminPage, AdminPageHeader } from "@/components/admin/common/AdminShell";
import AnalyticsChart from "@/components/admin/dashboard/AnalyticsChart";
import StatsCard from "@/components/admin/content/StatsCards";
import CuisineProgress from "@/components/admin/dashboard/CuisineProgress";
import RecentActivity from "@/components/admin/dashboard/RecentActivity";
import TopRecipes from "@/components/admin/dashboard/TopRecipes";
import { useDashboard } from "@/hooks/useDashboard";

export default function DashboardPage() {
  const { stats, chart, cuisines, topRecipes, activities, isLoading } = useDashboard();

  if (isLoading) return <AdminLoading />;

  return (
    <AdminPage>
      <AdminPageHeader
        title="Analytics Overview"
        description="Live snapshot of recipes, active users and platform engagement."
        actions={
          <Link
            href="/admin/analytics"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition hover:bg-accent"
          >
            <BarChart3 size={16} />
            View detailed analytics
          </Link>
        }
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Total Recipes" value={stats?.totalRecipes ?? 0} growth={stats?.growth.recipes ?? "0%"} color="#173124" icon={<BookOpen size={22} />} />
        <StatsCard title="Active Users" value={stats?.activeUsers ?? 0} growth={stats?.growth.users ?? "0%"} color="#3B82F6" icon={<Users size={22} />} />
        <StatsCard title="Total Likes" value={stats?.totalLikes ?? 0} growth={stats?.growth.likes ?? "0%"} color="#EF4444" icon={<Heart size={22} />} />
        <StatsCard title="Total Comments" value={stats?.totalComments ?? 0} growth={stats?.growth.comments ?? "0%"} color="#6366F1" icon={<MessageSquare size={22} />} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <AnalyticsChart data={chart} />
        <RecentActivity activities={activities} />
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <CuisineProgress cuisines={cuisines} />
        <TopRecipes recipes={topRecipes} />
      </section>
    </AdminPage>
  );
}
