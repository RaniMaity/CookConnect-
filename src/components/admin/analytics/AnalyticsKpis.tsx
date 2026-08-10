"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Users,
  Eye,
  Heart,
  Bookmark,
  MessageSquare,
  Star,
  ShieldAlert,
} from "lucide-react";

interface AnalyticsKpisProps {
  kpis?: {
    totalRecipes?: number;
    totalUsers?: number;
    totalViews?: number;
    totalLikes?: number;
    totalBookmarks?: number;
    totalComments?: number;
    totalReviews?: number;
    avgRating?: number | string;
  };
}

export default function AnalyticsKpis({ kpis }: AnalyticsKpisProps) {
  const cards = [
    { title: "Total Recipes", value: kpis?.totalRecipes, icon: <BookOpen size={20} />, color: "#173124" },
    { title: "Total Users", value: kpis?.totalUsers, icon: <Users size={20} />, color: "#3B82F6" },
    { title: "Total Views", value: kpis?.totalViews, icon: <Eye size={20} />, color: "#C76D1F" },
    { title: "Total Likes", value: kpis?.totalLikes, icon: <Heart size={20} />, color: "#EF4444" },
    { title: "Total Bookmarks", value: kpis?.totalBookmarks, icon: <Bookmark size={20} />, color: "#10B981" },
    { title: "Total Comments", value: kpis?.totalComments, icon: <MessageSquare size={20} />, color: "#6366F1" },
    { title: "Total Reviews", value: kpis?.totalReviews, icon: <Star size={20} />, color: "#F59E0B" },
    { title: "Avg Rating", value: kpis?.avgRating, icon: <ShieldAlert size={20} />, color: "#EC4899" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, idx) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.05 }}
          className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {card.title}
            </p>
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
              style={{ background: card.color }}
            >
              {card.icon}
            </div>
          </div>
          <h3 className="mt-4 text-2xl font-black tracking-tight text-foreground">
            {typeof card.value === "number" ? card.value.toLocaleString() : card.value ?? 0}
          </h3>
        </motion.div>
      ))}
    </div>
  );
}
