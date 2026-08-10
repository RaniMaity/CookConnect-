"use client";

import { usePathname, useRouter } from "next/navigation";
import { Bookmark, ChevronDown, Heart, LogIn, LogOut, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ToggleTheme from "@/components/common/ToggleTheme";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type ProfileDropdownVariant = "user" | "admin";

interface ProfileDropdownProps {
  variant?: ProfileDropdownVariant;
}

const getInitials = (name?: string) => {
  if (!name) return "U";
  const parts = name.trim().split(" ");
  return parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : name.slice(0, 2).toUpperCase();
};

const activeItemClass =
  "bg-accent text-accent-foreground focus:bg-accent dark:bg-primary/15 dark:text-foreground";

const ProfileDropdown = ({ variant = "user" }: ProfileDropdownProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticate, user, openAuthModal, logout } = useAuthStore();

  const isAdminPanel = variant === "admin";
  const profileHref = isAdminPanel ? "/admin/profile" : "/profile";
  const isProfileActive = isAdminPanel
    ? pathname.startsWith("/admin/profile")
    : pathname.startsWith("/profile");

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      toast.success(result.message);
      router.replace("/");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "flex cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2 transition focus:outline-none",
          "border-border bg-muted/40 hover:bg-accent/70",
          "dark:border-border/80 dark:bg-muted/50 dark:hover:bg-muted/70"
        )}
      >
        <Avatar className="h-10 w-10 border border-border shadow-sm">
          {user?.profilePic ? (
            <AvatarImage src={user.profilePic} alt={user.name || "User"} />
          ) : (
            <AvatarFallback className="bg-[#173124] text-sm font-bold text-white dark:bg-primary">
              {isAuthenticate ? getInitials(user?.name) : "GU"}
            </AvatarFallback>
          )}
        </Avatar>

        <div className="hidden text-left lg:block">
          <p className="text-sm font-semibold text-foreground">
            {isAuthenticate ? user?.name : "Login"}
          </p>
          {isAuthenticate && (
            <p className="max-w-[140px] truncate text-[11px] text-muted-foreground">
              {user?.email}
            </p>
          )}
        </div>

        <ChevronDown size={18} className="hidden text-muted-foreground lg:block" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-72 rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-xl"
      >
        {isAuthenticate ? (
          <>
            <div className="px-3 py-2.5">
              <p className="font-semibold text-foreground">{user?.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <DropdownMenuSeparator />
          </>
        ) : (
          <>
            <DropdownMenuItem
              onClick={() => openAuthModal("login")}
              className="cursor-pointer rounded-xl font-semibold text-[#C76D1F] focus:text-[#C76D1F] dark:text-[#E8944A]"
            >
              <LogIn size={17} className="mr-2" />
              Login / Signup
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}

        {isAuthenticate && (
          <>
            <DropdownMenuItem
              onClick={() => router.push(profileHref)}
              className={cn(
                "cursor-pointer rounded-xl",
                isProfileActive && activeItemClass
              )}
            >
              <User size={17} />
              My Profile
            </DropdownMenuItem>

            {!isAdminPanel && (
              <DropdownMenuItem
                onClick={() => router.push("/saved_recipe")}
                className={cn(
                  "cursor-pointer rounded-xl",
                  pathname.startsWith("/saved_recipe") && activeItemClass
                )}
              >
                <Bookmark size={17} />
                Saved Recipes
              </DropdownMenuItem>
            )}

            {!isAdminPanel && (
              <DropdownMenuItem
                onClick={() => router.push("/liked_recipe")}
                className={cn(
                  "cursor-pointer rounded-xl",
                  pathname.startsWith("/liked_recipe") && activeItemClass
                )}
              >
                <Heart size={17} />
                Liked Recipes
              </DropdownMenuItem>
            )}

            <DropdownMenuSeparator />

            <div className="flex items-center justify-between rounded-xl px-3 py-2">
              <span className="text-sm font-medium text-foreground">Dark Mode</span>
              <ToggleTheme />
            </div>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={handleLogout}
              className="cursor-pointer rounded-xl font-medium text-red-500 focus:text-red-500 dark:text-red-400"
            >
              <LogOut size={17} className="mr-2" />
              Logout
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileDropdown;
