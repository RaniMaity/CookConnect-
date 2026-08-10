"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { UserPlus, Star, Heart } from "lucide-react";

import { adminCardClass } from "@/components/admin/common/AdminShell";

type Activity = {
  id: string;
  title: string;
  subtitle: string;
  created_at: string;
  image?: string | null;
  type: string;
  color: string;
};

interface RecentActivityProps {
  activities: Activity[];
}

export default function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 15 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      className={`${adminCardClass} flex h-full flex-col`}
    >
      <div className="border-b border-border/70 px-6 py-5">
        <h3 className="text-lg font-semibold text-foreground">Recent Activities</h3>
      </div>

      <div className="flex-1 divide-y divide-border/70">
        {activities.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">No recent activity found</p>
        ) : (
          activities.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ x: 3 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-4 px-6 py-4"
            >
              {item.image ? (
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-border">
                  <Image src={item.image} alt={item.title} fill sizes="44px" className="object-cover" />
                </div>
              ) : (
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                  {item.type === "user" ? <UserPlus size={18} /> : item.type === "review" ? <Star size={18} /> : <Heart size={18} />}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <h4 className="truncate text-sm font-semibold text-foreground">{item.title}</h4>
                <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{item.subtitle}</p>
                <span className="mt-1.5 inline-block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  {new Date(item.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
