"use client";

import Image from "next/image";
import Link from "next/link";
import { Loader2, Soup } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useDiscoveryTaggedRecipes } from "@/hooks/useDiscovery";
import DiscoveryCard from "./DiscoveryCard";
import { DiscoveryRecipe } from "@/types/discovery.types";

export default function ComfortFoodSection() {
  const { data: recipes = [], isLoading } = useDiscoveryTaggedRecipes("comfortFood");

  if (isLoading) {
    return (
      <div className="flex h-80 items-center justify-center rounded-3xl bg-muted">
        <Loader2 className="animate-spin text-[#C76D1F]" size={28} />
      </div>
    );
  }

  if (recipes.length === 0) {
    return null;
  }

  const bannerRecipe = recipes[0] as DiscoveryRecipe;
  const cardRecipes = recipes.slice(1, 4) as DiscoveryRecipe[];

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className="space-y-6"
    >
      <div>
        <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C76D1F]">
          <Soup size={12} />
          Cozy Classics
        </span>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Comfort Food
        </h2>
      </div>

      <div className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-border sm:min-h-[380px]">
        <Image
          src={bannerRecipe.image_url || "/images/recipe-placeholder.svg"}
          alt={bannerRecipe.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />

        <div className="relative z-10 flex h-full min-h-[320px] flex-col justify-center p-6 sm:min-h-[380px] sm:p-10">
          <span className="mb-3 text-2xl">🍲</span>
          <h3 className="max-w-xl text-3xl font-extrabold text-white sm:text-4xl">
            {bannerRecipe.title}
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-7 text-white/85 sm:text-base">
            {bannerRecipe.description ||
              "Warm, satisfying dishes made for slow evenings, family tables, and feel-good cooking."}
          </p>
          <Link href={`/recipe/${bannerRecipe.id}`}>
            <Button className="mt-6 w-fit rounded-xl bg-[#C76D1F] font-bold text-white hover:bg-[#a85f18]">
              Explore Collection
            </Button>
          </Link>
        </div>
      </div>

      {cardRecipes.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {cardRecipes.map((recipe) => (
            <DiscoveryCard key={recipe.id} recipe={recipe} badge="🍲 Comfort Food" />
          ))}
        </div>
      )}
    </motion.section>
  );
}
