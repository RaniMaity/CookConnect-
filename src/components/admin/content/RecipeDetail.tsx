"use client";

import Image from "next/image";
import {
  Clock3,
  ChefHat,
  UtensilsCrossed,
  Flame,
} from "lucide-react";
import { recipeData } from "@/services/json/contentinput";



const RecipeDetail = () => {
  return (
    <section className="overflow-hidden rounded-[24px] border border-[#E8EDF2] bg-white shadow-[0_8px_30px_rgba(16,24,40,0.05)]">

      {/* ================= Hero Image ================= */}

      <div className="relative h-[360px] w-full overflow-hidden">

        <Image
          src={recipeData.image}
          alt={recipeData.title}
          fill
          priority
          className="object-cover"
        />

        {/* Dark Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

        {/* Status Badge */}

        <div className="absolute left-6 top-6">

          <span className="inline-flex items-center rounded-full bg-[#FFE7E7] px-4 py-2 text-xs font-semibold text-[#D92D20] shadow-sm">

            Flagged Recipe

          </span>

        </div>

      </div>

      {/* ================= Content ================= */}

      <div className="px-8 py-8">
              {/* ================= Recipe Header ================= */}

      <div className="border-b border-[#EEF2F6] pb-7">

        <div className="flex flex-wrap items-center gap-3">

          <span className="rounded-full bg-[#173124]/10 px-3 py-1 text-[12px] font-semibold text-[#173124]">
            {recipeData.category}
          </span>

          <span className="rounded-full bg-[#F4F4F5] px-3 py-1 text-[12px] font-medium text-[#667085]">
            {recipeData.cuisine}
          </span>

          <span className="rounded-full bg-[#FFF3E8] px-3 py-1 text-[12px] font-semibold text-[#C76D1F]">
            {recipeData.difficulty}
          </span>

        </div>

        <h1 className="mt-5 text-[34px] font-extrabold leading-[42px] tracking-[-0.02em] text-[#173124]">
          {recipeData.title}
        </h1>

        <p className="mt-4 max-w-4xl text-[15px] leading-7 text-[#667085]">
          {recipeData.description}
        </p>

      </div>

      {/* ================= Recipe Meta ================= */}

      <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">

        <div className="rounded-2xl border border-[#EEF2F6] bg-[#FCFCFD] p-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173124]/10">

            <Clock3 size={20} className="text-[#173124]" />

          </div>

          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-[#98A2B3]">
            Prep Time
          </p>

          <h4 className="mt-1 text-[18px] font-bold text-[#173124]">
            {recipeData.prepTime}
          </h4>

        </div>

        <div className="rounded-2xl border border-[#EEF2F6] bg-[#FCFCFD] p-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C76D1F]/10">

            <ChefHat size={20} className="text-[#C76D1F]" />

          </div>

          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-[#98A2B3]">
            Cook Time
          </p>

          <h4 className="mt-1 text-[18px] font-bold text-[#173124]">
            {recipeData.cookTime}
          </h4>

        </div>

        <div className="rounded-2xl border border-[#EEF2F6] bg-[#FCFCFD] p-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB]/10">

            <UtensilsCrossed size={20} className="text-[#2563EB]" />

          </div>

          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-[#98A2B3]">
            Servings
          </p>

          <h4 className="mt-1 text-[18px] font-bold text-[#173124]">
            {recipeData.servings}
          </h4>

        </div>

        <div className="rounded-2xl border border-[#EEF2F6] bg-[#FCFCFD] p-5">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EF4444]/10">

            <Flame size={20} className="text-[#EF4444]" />

          </div>

          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-[#98A2B3]">
            Calories
          </p>

          <h4 className="mt-1 text-[18px] font-bold text-[#173124]">
            {recipeData.calories}
          </h4>

        </div>

      </div>
            {/* ================= Recipe Body ================= */}

      <div className="mt-10 grid gap-10 xl:grid-cols-[360px_1fr]">

        {/* ================= Ingredients ================= */}

        <div>

          <h2 className="mb-6 text-[24px] font-bold text-[#173124]">
            Ingredients
          </h2>

          <div className="rounded-[20px] border border-[#E8EDF2] bg-[#FCFCFD] p-6">

            <ul className="space-y-4">

              {recipeData.ingredients.map((ingredient, index) => (

                <li
                  key={index}
                  className="flex items-start gap-3"
                >

                  <div className="mt-[6px] h-[8px] w-[8px] rounded-full bg-[#173124]" />

                  <span className="text-[15px] leading-7 text-[#344054]">
                    {ingredient}
                  </span>

                </li>

              ))}

            </ul>

          </div>

        </div>

        {/* ================= Instructions ================= */}

        <div>

          <h2 className="mb-6 text-[24px] font-bold text-[#173124]">
            Preparation Steps
          </h2>

          <div className="rounded-[20px] border border-[#E8EDF2] bg-white p-7">

            <div className="space-y-7">

              {recipeData.instructions.map((step, index) => (

                <div
                  key={index}
                  className="flex items-start gap-5"
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#173124] text-sm font-bold text-white">

                    {index + 1}

                  </div>

                  <div className="pt-[2px]">

                    <h4 className="text-[16px] font-semibold text-[#173124]">

                      Step {index + 1}

                    </h4>

                    <p className="mt-2 text-[15px] leading-7 text-[#667085]">

                      {step}

                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>
            {/* ================= Recipe Information ================= */}

      <div className="mt-12 rounded-[22px] border border-[#E8EDF2] bg-[#FCFCFD] p-7">

        <h2 className="text-[24px] font-bold text-[#173124]">
          Recipe Information
        </h2>

        <div className="mt-7 grid gap-6 md:grid-cols-2">

          <div className="flex items-center justify-between rounded-2xl bg-white p-5 border border-[#EEF2F6]">

            <span className="text-[15px] font-medium text-[#667085]">
              Recipe ID
            </span>

            <span className="font-semibold text-[#173124]">
              {recipeData.id}
            </span>

          </div>

          <div className="flex items-center justify-between rounded-2xl bg-white p-5 border border-[#EEF2F6]">

            <span className="text-[15px] font-medium text-[#667085]">
              Created Date
            </span>

            <span className="font-semibold text-[#173124]">
              {recipeData.createdAt}
            </span>

          </div>

          <div className="flex items-center justify-between rounded-2xl bg-white p-5 border border-[#EEF2F6]">

            <span className="text-[15px] font-medium text-[#667085]">
              Author
            </span>

            <span className="font-semibold text-[#173124]">
              {recipeData.author}
            </span>

          </div>

          <div className="flex items-center justify-between rounded-2xl bg-white p-5 border border-[#EEF2F6]">

            <span className="text-[15px] font-medium text-[#667085]">
              Cuisine
            </span>

            <span className="font-semibold text-[#173124]">
              {recipeData.cuisine}
            </span>

          </div>

        </div>

      </div>

    </div>

  </section>
  );
};

export default RecipeDetail;
        
    