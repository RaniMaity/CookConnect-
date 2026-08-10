"use client";

import { motion, type Variants } from "framer-motion";
import { useRouter } from "next/navigation";
import { Compass, CalendarCheck, PenLine } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

const features = [
  {
    id: "1",
    title: "Discover Recipes",
    description: "Explore thousands of community and chef recipes with full step-by-step guidance.",
    icon: Compass,
    isProtected: false,
    route: "/discovery",
    iconBg: "#E6F4EA",
    iconColor: "#173124",
  },
  {
    id: "2",
    title: "Plan Your Week",
    description: "Organize meals, generate smart grocery lists, and stay healthy all week long.",
    icon: CalendarCheck,
    isProtected: true,
    route: "/meal_planner",
    iconBg: "#FEF3C7",
    iconColor: "#C76D1F",
  },
  {
    id: "3",
    title: "Create Your Recipe",
    description: "Share your own recipes with ingredients, steps, and photos for the community.",
    icon: PenLine,
    isProtected: true,
    route: "/recipe/create",
    iconBg: "#ECE9FE",
    iconColor: "#6B21A8",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] } },
};

const FeatureCards = () => {
  const router = useRouter();
  const { isAuthenticate, openAuthModal } = useAuthStore();

  const handleCardClick = (feature: typeof features[0]) => {
    if (!feature.isProtected || isAuthenticate) {
      router.push(feature.route);
    } else {
      openAuthModal("login");
    }
  };

  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                onClick={() => handleCardClick(feature)}
                className="group cursor-pointer rounded-2xl border border-gray-200/80 bg-white p-8 transition-all duration-300 hover:border-gray-300 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
              >
                <motion.div
                  className="flex h-14 w-14 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{ background: feature.iconBg, color: feature.iconColor }}
                >
                  <Icon size={26} />
                </motion.div>

                <h3 className="mt-6 text-2xl font-bold text-[#173124] transition-colors duration-200 group-hover:text-[#C76D1F] dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-relaxed text-gray-500 dark:text-zinc-400">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureCards;