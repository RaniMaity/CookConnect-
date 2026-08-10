"use client";

import { useEffect, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Checkbox } from "@/components/ui/checkbox";
import { useExploreStore } from "@/store/useExploreStore";
import {
  CUISINE_FILTER_OPTIONS,
  CATEGORY_FILTER_OPTIONS,
  DIFFICULTY_FILTER_OPTIONS,
  DIET_FILTER_OPTIONS,
  TIME_FILTER_OPTIONS,
} from "@/services/explore.service";

type FilterOption = { value: string; label: string };

function FilterField({
  label,
  value,
  onValueChange,
  options,
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: readonly FilterOption[];
}) {
  const selectedLabel =
    options.find((option) => option.value === value)?.label ?? options[0]?.label;

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <Select
        value={value}
        onValueChange={(val) => onValueChange(val || value)}
      >
        <SelectTrigger className="h-9 min-w-[148px] rounded-lg border-border bg-muted/50 px-3 text-sm font-medium shadow-none">
          <SelectValue>{selectedLabel}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default function RecipeFilter() {
  const { filters, setFilter, showAdvanced, toggleAdvanced } = useExploreStore();
  const [searchTerm, setSearchTerm] = useState(filters.search || "");

  useEffect(() => {
    setSearchTerm(filters.search || "");
  }, [filters.search]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setFilter("search", searchTerm);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchTerm, setFilter]);

  return (
    <div className="sticky top-16 z-30 border-b border-border bg-background/80 px-6 py-4 backdrop-blur-md transition-all">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <motion.div
          initial={{ opacity: 0, width: "200px" }}
          animate={{ opacity: 1, width: "100%" }}
          className="relative flex max-w-xl flex-1 items-center"
        >
          <Search className="absolute left-3 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search recipes, ingredients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-4 text-sm outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </motion.div>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Sort by:</span>
          <Select
            value={filters.sortBy || "newest"}
            onValueChange={(val) => setFilter("sortBy", (val || "newest") as typeof filters.sortBy)}
          >
            <SelectTrigger className="h-9 w-[170px] border-none bg-transparent font-medium shadow-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="calories_low">Lowest Calories</SelectItem>
              <SelectItem value="calories_high">Highest Calories</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-5 border-t border-dashed border-border pt-4">
        <FilterField
          label="Category"
          value={filters.category || "all"}
          onValueChange={(val) => setFilter("category", val)}
          options={CATEGORY_FILTER_OPTIONS}
        />

        <FilterField
          label="Cuisine"
          value={filters.cuisine || "all"}
          onValueChange={(val) => setFilter("cuisine", val)}
          options={CUISINE_FILTER_OPTIONS}
        />

        <FilterField
          label="Time"
          value={filters.maxTime ? String(filters.maxTime) : "all"}
          onValueChange={(val) => setFilter("maxTime", val === "all" ? 0 : Number(val))}
          options={TIME_FILTER_OPTIONS}
        />

        <FilterField
          label="Difficulty"
          value={filters.difficulty || "all"}
          onValueChange={(val) => setFilter("difficulty", val)}
          options={DIFFICULTY_FILTER_OPTIONS}
        />

        <FilterField
          label="Diet"
          value={filters.diet || "all"}
          onValueChange={(val) => setFilter("diet", val)}
          options={DIET_FILTER_OPTIONS}
        />

        <button
          type="button"
          onClick={toggleAdvanced}
          className="mb-0.5 flex h-9 items-center gap-1.5 rounded-xl border border-dashed border-border px-3 text-xs font-medium text-muted-foreground transition hover:border-primary hover:text-primary cursor-pointer"
        >
          <Sparkles size={14} className="text-[#C76D1F]" />
          Advanced Filters
        </button>
      </div>

      <AnimatePresence>
        {showAdvanced && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 flex flex-wrap items-center gap-6 rounded-2xl border border-border bg-muted/40 p-4 text-xs">
              <label className="flex cursor-pointer items-center gap-2">
                <Checkbox
                  checked={filters.minRating === 4}
                  onCheckedChange={(checked) =>
                    setFilter("minRating", checked ? 4 : 0)
                  }
                />
                <span className="font-medium text-foreground">4★ & above</span>
              </label>

              <label className="flex cursor-pointer items-center gap-2">
                <Checkbox
                  checked={filters.maxCalories === 300}
                  onCheckedChange={(checked) =>
                    setFilter("maxCalories", checked ? 300 : 0)
                  }
                />
                <span className="font-medium text-foreground">
                  Under 300 kcal
                </span>
              </label>

              <label className="flex cursor-pointer items-center gap-2">
                <Checkbox
                  checked={!!filters.highProtein}
                  onCheckedChange={(checked) =>
                    setFilter("highProtein", !!checked)
                  }
                />
                <span className="font-medium text-foreground">
                  High Protein (&gt;20g)
                </span>
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
