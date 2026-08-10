"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandName } from "@/components/common/BrandDisplay";
import { usePathname, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";


import { Plus ,LayoutDashboard,
  UtensilsCrossed,
  Users,
  ChartColumn,
  Settings}from "lucide-react";

 const userSidebarLinks = [
  {
    title: "Meal Planner",
    href: "/meal_planner",
    icon: LayoutDashboard,
  },
  {
    title: "Explore",
    href: "/explore",
    icon: UtensilsCrossed,
  },
  {
    title: "Create Recipe",
    href: "/recipe/create",
    icon: Users,
  },
 
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

const UserSidebar = () => {
  const pathname = usePathname();
  const router=useRouter();

  return (
    <aside className="sticky top-0 flex h-screen w-[260px] shrink-0 self-start flex-col border-r border-gray-200 bg-[#FAFAF8] dark:border-zinc-800 dark:bg-zinc-950">

      {/* Logo */}

      <div className="border-b border-gray-200 px-5 py-6 dark:border-zinc-800">

        <Link href="/meal_planner" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="CookConnect"
            width={60}
            height={60}
            className="rounded-full"
          />
          <BrandName className="text-3xl font-extrabold tracking-tight text-[#173124] dark:text-white" />
        </Link>

        <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400">
          Culinary Management
        </p>

      </div>

      {/* Menu */}

      <div className="flex-1 px-5 py-7">

        <nav className="space-y-2">

          {userSidebarLinks.map((item) => {
            const Icon = item.icon;

            const active = pathname === item.href;

            return (
              <Link key={item.title} href={item.href}>

                <div
                  className={`flex h-12 items-center gap-3 rounded-xl px-4 transition-all

                  ${
                    active
                      ? "bg-[#173124] text-white shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                  }`}
                >
                  <Icon size={19} />

                  <span className="text-[15px] font-medium">
                    {item.title}
                  </span>
                </div>

              </Link>
            );
          })}
        </nav>

      </div>

     {/* Bottom Button */}
      <div className="border-t border-gray-200 p-5 dark:border-zinc-800">
        <Button 
          onClick={() => router.push("/recipe/create")}
          className="h-12 w-full bg-[#173124] text-white hover:bg-[#234937]"
        >
          <Plus className="mr-2 h-5 w-5" />
          New Recipe
        </Button>
      </div>
    </aside>
  );
};

export default UserSidebar;