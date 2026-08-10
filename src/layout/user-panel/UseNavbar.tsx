"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import SearchBar from "@/components/common/SearchBar";
import NotificationMenu from "@/components/common/NotificationMenu";
import ProfileDropdown from "@/components/common/ProfileDropdown";
import { useAuthStore } from "@/store/useAuthStore";

const plannerNavItems = [
  {
    title: "Planner",
    href: "/meal-planner",
  },
  {
    title: "Inventory",
    href: "/inventory",
  },
  {
    title: "Suppliers",
    href: "/suppliers",
  },
];

const UserNavbar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const { isAuthenticate, isHydrated, role, openAuthModal } = useAuthStore();

  const isRecipeDetailPage =
    /^\/recipe\/[^/]+$/.test(pathname) &&
    !["create", "edit", "preview"].includes(pathname.split("/")[2] ?? "");

  useEffect(() => {
    if (!isHydrated) return;

    if (isRecipeDetailPage && !isAuthenticate) return;

    if (!isAuthenticate) {
      router.push("/");
      openAuthModal("login");
      return;
    }

    if (role === "ADMIN" && !isRecipeDetailPage) {
      router.replace("/admin/dashboard");
    }
  }, [isHydrated, isAuthenticate, role, isRecipeDetailPage, router, openAuthModal]);

  if (!isHydrated) {
    return null;
  }

  if (!isAuthenticate) {
    return null;
  }

  if (role === "ADMIN" && !isRecipeDetailPage) {
    return null;
  }

  const isPlannerPage =
    pathname.startsWith("/meal-planner") ||
    pathname.startsWith("/inventory") ||
    pathname.startsWith("/suppliers");

  const hideSearchBar =
    pathname.startsWith("/liked_recipe") || pathname.startsWith("/saved_recipe");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-6 px-5 lg:px-8">
        
        {/* Left Section */}
        <div className="flex flex-1 items-center gap-4">
          {/* Mobile Menu */}
          <button className="rounded-lg p-2 transition hover:bg-accent lg:hidden">
            <Menu size={22} />
          </button>

          {/* Search */}
          {!hideSearchBar && <SearchBar />}
        </div>

        {/* Center Section: Planner Navigation */}
        {isPlannerPage && (
          <nav className="hidden items-center gap-8 lg:flex">
            {plannerNavItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`relative text-[15px] font-medium transition ${
                    active
                      ? "text-[#173124] dark:text-white font-semibold"
                      : "text-muted-foreground hover:text-[#173124] dark:hover:text-white"
                  }`}
                >
                  {item.title}
                  {active && (
                    <span className="absolute -bottom-[22px] left-0 h-[3px] w-full rounded-full bg-[#C76D1F]" />
                  )}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <NotificationMenu />
          <ProfileDropdown variant="user" />
        </div>
      </div>

      {/* Mobile Planner Navigation */}
      {isPlannerPage && (
        <div className="flex overflow-x-auto border-t border-border px-4 py-3 lg:hidden">
          <div className="flex gap-6">
            {plannerNavItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`whitespace-nowrap text-sm font-medium ${
                    active ? "text-[#C76D1F] font-semibold" : "text-muted-foreground"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default UserNavbar;
