"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";

import { BrandName } from "@/components/common/BrandDisplay";
import { cn } from "@/lib/utils";

const menus = [
  { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Content", href: "/admin/content", icon: BookOpen },
  { title: "Users", href: "/admin/users", icon: Users },
  { title: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { title: "Settings", href: "/admin/settings", icon: Settings },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-[270px] flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex h-20 items-center border-b border-sidebar-border pl-4 pr-3">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5 overflow-visible">
          <Image
            src="/logo.png"
            alt="CookConnect"
            width={60}
            height={60}
            className="shrink-0 rounded-full"
          />
          <BrandName className="whitespace-nowrap text-[22px] font-black tracking-tight text-sidebar-foreground" />
        </Link>
      </div>

      <div className="flex-1 px-5 py-8">
        <p className="mb-5 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Navigation
        </p>

        <div className="space-y-2">
          {menus.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "flex h-12 items-center gap-3 rounded-xl px-4 transition-all",
                    active
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon size={20} />
                  <span className="text-[15px] font-medium">{item.title}</span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
