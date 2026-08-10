"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";

import { adminCardClass } from "@/components/admin/common/AdminShell";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  growth: string;
  color: string;
}

const StatsCard = ({ title, value, icon, growth, color }: StatsCardProps) => {
  const isPositive = !growth.startsWith("-");

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className={`${adminCardClass} group relative overflow-hidden p-6 transition-all duration-300 hover:shadow-md`}
    >
      <div
        className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-10 blur-3xl"
        style={{ background: color }}
      />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-foreground">{value}</h2>
        </div>

        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md"
          style={{ background: color }}
        >
          {icon}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div
          className={`flex items-center gap-2 rounded-full px-3 py-1 ${
            isPositive ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-red-500/10 text-red-600 dark:text-red-400"
          }`}
        >
          {isPositive ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
          <span className="text-xs font-semibold">{growth}</span>
        </div>
        <span className="text-xs text-muted-foreground">vs last month</span>
      </div>
    </motion.div>
  );
};

export default StatsCard;
