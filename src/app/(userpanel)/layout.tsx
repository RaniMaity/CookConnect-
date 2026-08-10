"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import UserNavbar from "@/layout/user-panel/UseNavbar";
import UserSidebar from "@/layout/user-panel/UserSidebar";
import Navbar from "@/components/Home/Navbar";

import { useAuthStore } from "@/store/useAuthStore";

interface UserLayoutProps {
  children: React.ReactNode;
}

const isPublicRecipeRoute = (pathname: string) =>
  /^\/recipe\/[^/]+$/.test(pathname) &&
  !["create", "edit", "preview"].includes(pathname.split("/")[2] ?? "");

export default function UserLayout({
  children,
}: UserLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isPublicRecipeView = isPublicRecipeRoute(pathname);

  const {
    isHydrated,
    isAuthenticate,
    openAuthModal,
  } = useAuthStore();

  useEffect(() => {
    if (!isHydrated) return;

    if (isPublicRecipeView) return;

    if (!isAuthenticate) {
      router.replace("/");
      openAuthModal("login");
    }
  }, [
    isHydrated,
    isAuthenticate,
    isPublicRecipeView,
    router,
    openAuthModal,
  ]);

  if (!isHydrated) {
    return null;
  }

  if (!isAuthenticate) {
    if (isPublicRecipeView) {
      return (
        <div className="min-h-screen bg-background">
          <Navbar />
          <main className="container mx-auto px-4 py-8 sm:px-6">{children}</main>
        </div>
      );
    }

    return null;
  }

  return (
    <div className="flex min-h-screen bg-background">
      <UserSidebar />

      <div className="flex flex-1 flex-col">
        <UserNavbar />

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
