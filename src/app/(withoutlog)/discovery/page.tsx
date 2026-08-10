"use client";

import Navbar from "@/components/Home/Navbar";
import FeaturedCollection from "@/components/user/discovery/FeaturedCollection";
import SeasonalCarousel from "@/components/user/discovery/SeasonalCarousel";
import ComfortFoodSection from "@/components/user/discovery/ComfortFoodSection";
import OnePotMasonry from "@/components/user/discovery/OnePotMasonry";

export default function DiscoveryPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-background pb-20 text-foreground">
        <div className="mx-auto max-w-7xl space-y-16 px-4 pt-8 sm:px-6 sm:pt-10">
          <FeaturedCollection />
          <SeasonalCarousel />
          <ComfortFoodSection />
          <OnePotMasonry />
        </div>
      </div>
    </>
  );
}
