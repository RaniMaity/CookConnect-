"use client";

import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

import { adminCardClass } from "@/components/admin/common/AdminShell";

interface ChartsSectionProps {
  engagementTrend: Array<Record<string, string | number>>;
  userGrowth: Array<Record<string, string | number>>;
  cuisineDistribution: Array<{ name: string; count: number }>;
  recipeStatus: Array<{ name: string; value: number; color: string }>;
}

export default function AnalyticsChartsSection({
  engagementTrend,
  userGrowth,
  cuisineDistribution,
  recipeStatus,
}: ChartsSectionProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`${adminCardClass} p-6`}>
        <div className="mb-6 flex items-center justify-between border-b border-border/50 pb-4">
          <h3 className="text-base font-semibold text-foreground">Views & Engagement Trends</h3>
          <span className="text-xs text-muted-foreground">Views, Likes, Bookmarks & Comments</span>
        </div>
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={engagementTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} className="fill-muted-foreground" />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
              <Line type="monotone" dataKey="views" stroke="#173124" strokeWidth={2.5} dot={false} name="Views" />
              <Line type="monotone" dataKey="likes" stroke="#EF4444" strokeWidth={2} dot={false} name="Likes" />
              <Line type="monotone" dataKey="bookmarks" stroke="#10B981" strokeWidth={2} dot={false} name="Bookmarks" />
              <Line type="monotone" dataKey="comments" stroke="#6366F1" strokeWidth={2} dot={false} name="Comments" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`${adminCardClass} p-6`}>
        <div className="mb-6 flex items-center justify-between border-b border-border/50 pb-4">
          <h3 className="text-base font-semibold text-foreground">User Growth Analysis</h3>
          <span className="text-xs text-muted-foreground">Monthly New Registrations</span>
        </div>
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={userGrowth} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} className="fill-muted-foreground" />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2.5} fill="#3B82F6" fillOpacity={0.15} name="New Users" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`${adminCardClass} p-6`}>
        <div className="mb-6 flex items-center justify-between border-b border-border/50 pb-4">
          <h3 className="text-base font-semibold text-foreground">Cuisine Distribution</h3>
          <span className="text-xs text-muted-foreground">Recipes per Cuisine</span>
        </div>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cuisineDistribution} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} className="fill-muted-foreground" />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="count" fill="#C76D1F" radius={[8, 8, 0, 0]} name="Recipes" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`${adminCardClass} flex flex-col justify-between p-6`}>
        <div className="mb-2 flex items-center justify-between border-b border-border/50 pb-4">
          <h3 className="text-base font-semibold text-foreground">Recipe Status Breakdown</h3>
          <span className="text-xs text-muted-foreground">Published vs Draft</span>
        </div>
        <div className="flex h-[260px] items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={recipeStatus} cx="50%" cy="50%" innerRadius={65} outerRadius={95} paddingAngle={6} dataKey="value" label>
                {recipeStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
