"use client";

import { useEffect } from "react";
import { Search, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { useExploreStore } from "@/store/useExploreStore";
import { usePathname, useRouter } from "next/navigation";

const SearchBar = () => {
  const { filters, setFilter } = useExploreStore();

  const router = useRouter();
  const pathname = usePathname();

  // Sync search value after refresh/navigation
  useEffect(() => {
    if (!filters.search) {
      setFilter("search", "");
    }
  }, []);

  const handleSearch = () => {
    const keyword = (filters.search || "").trim();

    if (!keyword) return;

    if (pathname !== "/explore") {
      router.push("/explore");
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -15 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className="relative w-full max-w-xl"
    >
      {/* Search Icon */}
      <button
        type="button"
        onClick={handleSearch}
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2"
      >
        <Search
          size={18}
          className="text-muted-foreground cursor-pointer"
        />
      </button>

      <Input
        type="text"
        placeholder="Search recipes, ingredients"
        value={filters.search || ""}
        onChange={(e) =>
          setFilter("search", e.target.value)
        }
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        className="
          h-11
          rounded-full
          border-border
          bg-muted/40
          pl-11
          pr-12
          text-sm
          transition-all
          duration-300
          focus-visible:bg-background
          focus-visible:ring-2
          focus-visible:ring-[#C76D1F]
        "
      />

      {/* AI/Search Button */}
      <button
        type="button"
        onClick={handleSearch}
        className="
          absolute
          right-2
          top-1/2
          flex
          h-8
          w-8
          -translate-y-1/2
          items-center
          justify-center
          rounded-full
          transition
          hover:bg-[#C76D1F]/10
        "
      >
        <Sparkles
          size={16}
          className="text-[#C76D1F]"
        />
      </button>
    </motion.div>
  );
};

export default SearchBar;