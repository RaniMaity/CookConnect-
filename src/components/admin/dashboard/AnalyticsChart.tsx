"use client";

import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { adminCardClass } from "@/components/admin/common/AdminShell";
import type { DashboardChartPoint } from "@/services/dashboard.service";

interface AnalyticsChartProps {
  data: DashboardChartPoint[];
}

export default function AnalyticsChart({ data }: AnalyticsChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={adminCardClass}
    >
      <div className="flex items-center justify-between border-b border-border/70 px-6 py-5">
        <h3 className="text-lg font-semibold text-foreground">Engagement (Last 7 Days)</h3>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="h-[10px] w-[10px] rounded-full bg-[#EF4444]" />
            <span>Likes</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-[10px] w-[10px] rounded-full bg-[#6366F1]" />
            <span>Comments</span>
          </div>
        </div>
      </div>

      <div className="h-[330px] px-4 py-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 20, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" className="stroke-border" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} className="fill-muted-foreground" />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} className="fill-muted-foreground" />
            <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
            <Line type="monotone" dataKey="likes" stroke="#EF4444" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="comments" stroke="#6366F1" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
