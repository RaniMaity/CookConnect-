"use client";

import Image from "next/image";
import Link from "next/link";
import { Loader2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useFeaturedRecipes } from "@/hooks/useDiscovery";
import DiscoveryCard from "./DiscoveryCard";
import { DiscoveryRecipe } from "@/types/discovery.types";

export default function FeaturedCollection() {
  const { data: featured = [], isLoading } = useFeaturedRecipes();

  if (isLoading) {
    return (
      <div className="flex h-[520px] items-center justify-center rounded-[32px] bg-muted">
        <Loader2 className="animate-spin text-[#C76D1F]" size={32} />
      </div>
    );
  }

  if (featured.length === 0) {
    return null;
  }

  const heroRecipe = featured[0] as DiscoveryRecipe;
  const smallRecipes = featured.slice(1, 5) as DiscoveryRecipe[];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="text-center">
        <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#C76D1F]">
          <Sparkles size={12} />
          Featured Collection
        </span>
      </div>

      <Link href={`/recipe/${heroRecipe.id}`} className="group block">
        <div className="relative min-h-[360px] overflow-hidden rounded-[32px] border border-border shadow-lg sm:min-h-[440px]">
          <Image
            src={heroRecipe.image_url || "/images/recipe-placeholder.svg"}
            alt={heroRecipe.title}
            fill
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
            <span className="mb-3 w-fit rounded-full bg-[#C76D1F] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              Editor&apos;s Pick
            </span>
            <h2 className="max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              {heroRecipe.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              {heroRecipe.description ||
                "A standout recipe curated by the CookConnect team for home chefs who want something special."}
            </p>
            <Button className="mt-6 w-fit rounded-xl bg-white font-bold text-[#173124] hover:bg-amber-300">
              View Recipe
            </Button>
          </div>
        </div>
      </Link>

      {smallRecipes.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {smallRecipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            >
              <DiscoveryCard recipe={recipe} size="compact" />
            </motion.div>
          ))}
        </div>
      )}
    </motion.section>
  );
}
