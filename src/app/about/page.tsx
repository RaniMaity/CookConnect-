"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bookmark,
  CalendarDays,
  CheckCircle2,
  Compass,
  PenLine,
} from "lucide-react";
import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";
import { BrandName } from "@/components/common/BrandDisplay";

const features = [
  {
    icon: Compass,
    title: "Discover Recipes",
    description: "Browse curated and community-created recipes.",
    color: "#E6F4EA",
    iconColor: "#173124",
  },
  {
    icon: PenLine,
    title: "Share Your Recipes",
    description: "Create and publish your own recipes.",
    color: "#FEF3C7",
    iconColor: "#C76D1F",
  },
  {
    icon: CalendarDays,
    title: "Plan Your Meals",
    description: "Organize breakfast, lunch, dinner, and snacks with the meal planner.",
    color: "#ECE9FE",
    iconColor: "#6B21A8",
  },
  {
    icon: Bookmark,
    title: "Save Favorites",
    description: "Like and bookmark recipes for quick access.",
    color: "#FEE2E2",
    iconColor: "#B91C1C",
  },
];

const whyPoints = [
  "Modern UI",
  "Community Driven",
  "Meal Planning",
  "Personalized Experience",
];

const stats = [
  { value: "500+", label: "Recipes" },
  { value: "150+", label: "Community Members" },
  { value: "20+", label: "Categories" },
  { value: "1000+", label: "Meals Planned" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F8F9FA] dark:bg-zinc-950">
        <section className="border-b border-gray-200 bg-gradient-to-br from-[#173124]/5 via-background to-[#C76D1F]/10 px-5 py-16 dark:border-zinc-800 sm:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-bold uppercase tracking-[0.2em] text-[#C76D1F]"
            >
              About Us
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-4 text-4xl font-extrabold tracking-tight text-[#173124] dark:text-white sm:text-5xl"
            >
              About <BrandName />
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600 dark:text-zinc-400 sm:text-lg"
            >
              Discover, create, and organize recipes with a modern meal planning experience.
            </motion.p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
            <h2 className="text-2xl font-extrabold text-[#173124] dark:text-white sm:text-3xl">
              Our Story
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-gray-600 dark:text-zinc-400">
              <BrandName /> is a modern recipe sharing and meal planning platform designed for
              home cooks, food bloggers, and culinary enthusiasts. Our goal is to make
              discovering, creating, and organizing recipes simple and enjoyable.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-16 sm:pb-20">
          <h2 className="mb-8 text-center text-2xl font-extrabold text-[#173124] dark:text-white sm:text-3xl">
            What You Can Do
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-3xl border border-gray-200/80 bg-white p-7 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ background: feature.color, color: feature.iconColor }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#173124] dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-zinc-400">
                    {feature.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-16 sm:pb-20">
          <div className="rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
            <h2 className="text-2xl font-extrabold text-[#173124] dark:text-white sm:text-3xl">
              Why <BrandName />?
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {whyPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 rounded-2xl bg-[#F8F9FA] px-4 py-3 dark:bg-zinc-800/60"
                >
                  <CheckCircle2 className="shrink-0 text-[#C76D1F]" size={20} />
                  <span className="font-semibold text-[#173124] dark:text-white">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-20">
          <div className="rounded-3xl border border-gray-200/80 bg-gradient-to-br from-[#173124] to-[#234837] p-8 text-white shadow-lg sm:p-10">
            <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
              Platform Statistics
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-extrabold text-[#F0B35A] sm:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-sm font-medium text-white/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-200 bg-white px-5 py-12 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-gray-600 dark:text-zinc-400">
              Ready to start your culinary journey?
            </p>
            <Link
              href="/discovery"
              className="rounded-xl bg-[#173124] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#234837]"
            >
              Explore Recipes
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
