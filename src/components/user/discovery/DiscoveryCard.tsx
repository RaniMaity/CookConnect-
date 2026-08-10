"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DiscoveryRecipe } from "@/types/discovery.types";

type DiscoveryCardSize = "default" | "compact" | "large" | "small";

interface DiscoveryCardProps {
  recipe: DiscoveryRecipe;
  badge?: string;
  size?: DiscoveryCardSize;
  tightLayout?: boolean;
  className?: string;
}

const imageHeights: Record<DiscoveryCardSize, string> = {
  default: "h-56",
  compact: "h-40",
  large: "h-[320px] sm:h-[360px]",
  small: "h-44 sm:h-48",
};

export default function DiscoveryCard({
  recipe,
  badge,
  size = "default",
  tightLayout = false,
  className = "",
}: DiscoveryCardProps) {
  const categoryBadge =
    badge || recipe.cuisine_type || recipe.category || "Recipe";

  if (size === "compact") {
    return (
      <motion.article
        whileHover={{ y: -3 }}
        transition={{ duration: 0.2 }}
        className={`group h-full ${className}`}
      >
        <Link href={`/recipe/${recipe.id}`} className="block h-full">
          <div className="relative h-full min-h-[180px] overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <Image
              src={recipe.image_url || "/images/recipe-placeholder.svg"}
              alt={recipe.title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="absolute left-3 top-3 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              {categoryBadge}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 className="line-clamp-2 text-base font-bold leading-tight">
                {recipe.title}
              </h3>
              <p className="mt-1 line-clamp-1 text-xs text-white/80">
                {recipe.description || "A recipe worth trying tonight."}
              </p>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg ${
        tightLayout ? "" : "h-full"
      } ${className}`}
    >
      <div className={`relative w-full overflow-hidden bg-muted ${imageHeights[size]}`}>
        <Image
          src={recipe.image_url || "/images/recipe-placeholder.svg"}
          alt={recipe.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#173124]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
          {categoryBadge}
        </span>
      </div>

      <div className={tightLayout ? "p-4 sm:p-5" : "flex flex-1 flex-col justify-between p-4 sm:p-5"}>
        <div>
          <h3 className="line-clamp-2 text-lg font-bold leading-tight text-foreground transition-colors group-hover:text-[#C76D1F]">
            {recipe.title}
          </h3>
          <p className="mt-2 line-clamp-1 text-sm text-muted-foreground">
            {recipe.description || "Fresh flavors to inspire your next meal."}
          </p>
        </div>

        <Link href={`/recipe/${recipe.id}`} className="mt-4 block">
          <Button
            variant="outline"
            className="w-full rounded-xl border-[#173124]/20 font-semibold text-[#173124] hover:bg-[#173124] hover:text-white dark:text-foreground"
          >
            View Recipe
            <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>
    </motion.article>
  );
}
