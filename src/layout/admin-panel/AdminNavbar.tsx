"use client";

import { useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import ProfileDropdown from "@/components/common/ProfileDropdown";
import ToggleTheme from "@/components/common/ToggleTheme";
import { Search, ChevronRight, BookOpen, Users, Loader2 } from "lucide-react";
import { useAdminGlobalSearchStore } from "@/store/admin/useAdminGlobalSearchStore";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabsae.config";

export default function AdminNavbar() {
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);
  const [isPending, startTransition] = useTransition();

  const { searchQuery = "", isSearchOpen, setSearchQuery, setIsSearchOpen, resetSearch } =
    useAdminGlobalSearchStore();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setIsSearchOpen]);

  // TanStack Query for Global Search
  const { data: searchResults, isLoading } = useQuery({
    queryKey: ["admin-global-search", searchQuery],
    queryFn: async () => {
      const queryText = searchQuery?.trim();
      if (!queryText) return { recipes: [], users: [] };

      const [recipesRes, usersRes] = await Promise.all([
        supabase
          .from("recipes")
          .select("id, title, image_url")
          .ilike("title", `%${queryText}%`)
          .limit(4),
        supabase
          .from("users")
          .select("id, name, email, profilePic")
          .ilike("name", `%${queryText}%`)
          .limit(4),
      ]);

      return {
        recipes: recipesRes.data || [],
        users: usersRes.data || [],
      };
    },
    enabled: Boolean(searchQuery?.trim()),
    staleTime: 1000 * 60 * 2,
  });

  const recipes = searchResults?.recipes || [];
  const users = searchResults?.users || [];
  const hasResults = recipes.length > 0 || users.length > 0;

  return (
    <header className="sticky top-0 z-45 flex h-20 items-center justify-between border-b border-border bg-card/80 px-8 backdrop-blur-md">
      <div className="flex flex-col">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Admin</span>
          <ChevronRight size={14} />
          <span className="font-medium text-foreground">Management</span>
        </div>
        <h1 className="mt-1 text-[28px] font-bold tracking-tight text-foreground">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative hidden lg:block" ref={searchRef}>
          <div className="relative flex items-center">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery || ""}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => {
                if (searchQuery?.trim()) setIsSearchOpen(true);
              }}
              placeholder="Search recipes, users..."
              className="h-12 w-[320px] rounded-2xl border border-border bg-muted/40 pl-11 pr-10 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground focus:border-primary/30 focus:bg-card focus:ring-4 focus:ring-primary/5"
            />
            {(isLoading || isPending) && (
              <Loader2 size={16} className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-gray-400" />
            )}
          </div>

          {isSearchOpen && searchQuery?.trim().length > 0 && (
            <div className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
              {!hasResults && !isLoading ? (
                <div className="p-4 text-center text-xs text-gray-500">
                  No results found for &quot;{searchQuery}&quot;
                </div>
              ) : (
                <div className="max-h-[380px] overflow-y-auto divide-y divide-gray-100 dark:divide-zinc-800">
                  {recipes.length > 0 && (
                    <div className="p-2">
                      <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Recipes
                      </p>
                      {recipes.map((recipe) => (
                        <div
                          key={recipe.id}
                          onClick={() => {
                            resetSearch();
                            startTransition(() => {
                              router.push(`/recipe/${recipe.id}`);
                            });
                          }}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-gray-50 dark:hover:bg-zinc-800 cursor-pointer transition"
                        >
                          <BookOpen size={16} className="text-[#173124] shrink-0" />
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">
                            {recipe.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {users.length > 0 && (
                    <div className="p-2">
                      <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Users
                      </p>
                      {users.map((user) => (
                        <div
                          key={user.id}
                          onClick={() => {
                            resetSearch();
                            startTransition(() => {
                              router.push(
                                `/admin/users?search=${encodeURIComponent(user.name || user.email || "")}`
                              );
                            });
                          }}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-gray-50 dark:hover:bg-zinc-800 cursor-pointer transition"
                        >
                          <Users size={16} className="text-[#C76D1F] shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-400 truncate">{user.email}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <ToggleTheme />
        <ProfileDropdown variant="admin" />
      </div>
    </header>
  );
}