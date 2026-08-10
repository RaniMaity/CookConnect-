"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/store/useAuthStore";
import NotificationMenu from "@/components/common/NotificationMenu";
import ToggleTheme from "@/components/common/ToggleTheme";
import { BrandName } from "@/components/common/BrandDisplay";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticate, isHydrated, role, openAuthModal } = useAuthStore();

  const handleGetStarted = () => {
    if (isAuthenticate) {
      router.push(role === "ADMIN" ? "/admin/dashboard" : "/explore");
    } else {
      openAuthModal("login");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="CookConnect"
            width={60}
            height={60}
            priority
            className="rounded-full"
          />
          <BrandName className="text-3xl font-extrabold text-[#173124] tracking-tight dark:text-white" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-semibold transition-colors",
                pathname === link.href
                  ? "text-[#C76D1F]"
                  : "text-gray-600 hover:text-[#173124] dark:text-zinc-400 dark:hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isHydrated && isAuthenticate && role !== "ADMIN" ? (
            <div className="hidden md:block">
              <NotificationMenu />
            </div>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex"
              aria-label="Sign in to view notifications"
              onClick={() => openAuthModal("login")}
            >
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notifications</span>
            </Button>
          )}

          <ToggleTheme />

          {isHydrated && !isAuthenticate && (
            <Button
              onClick={() => openAuthModal("login")}
              className="hidden rounded-lg bg-[#173124] px-5 text-white hover:bg-[#234837] md:flex"
            >
              Login / Signup
            </Button>
          )}

          <Button
            onClick={handleGetStarted}
            className="rounded-lg bg-[#173124] px-6 text-white shadow-md transition-all duration-300 hover:bg-[#234837]"
          >
            Get Started
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-48 md:hidden">
              <DropdownMenuItem
                onClick={() => router.push("/about")}
                className={cn("cursor-pointer", pathname === "/about" && "text-[#C76D1F] font-semibold")}
              >
                About
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => router.push("/contact")}
                className={cn("cursor-pointer", pathname === "/contact" && "text-[#C76D1F] font-semibold")}
              >
                Contact
              </DropdownMenuItem>

              <DropdownMenuItem onClick={handleGetStarted} className="cursor-pointer">
                Get Started
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
