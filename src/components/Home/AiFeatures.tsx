"use client";

import { motion, type Variants } from "framer-motion";
import { CircleCheck, ScanSearch, ChefHat } from "lucide-react";

import styles from "@/styles/AiFeatures.module.css";

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const AiFeatures = () => {
  return (
    <section className="bg-gray-200 py-20 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]"
        >
          <motion.div
            variants={item}
            className={`${styles.aiCard} rounded-[26px] p-8`}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10">
              <ChefHat size={28} className="text-white" />
            </div>

            <h3 className="mt-7 text-[30px] font-bold text-white">
              Guided Cooking Mode
            </h3>

            <p className="mt-5 max-w-md leading-8 text-white/75">
              Open any recipe and cook with interactive prep lists,
              ingredient checkoffs, and clear step-by-step instructions
              designed for the home kitchen.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <CircleCheck size={18} className="text-[#A5E6B2]" />
                <span className="text-white/90">Ingredient checklists</span>
              </div>

              <div className="flex items-center gap-3">
                <CircleCheck size={18} className="text-[#A5E6B2]" />
                <span className="text-white/90">Step-by-step preparation</span>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            <motion.article
              variants={item}
              className={`${styles.featureCard} group`}
            >
              <div className="flex gap-5">
                <div className={styles.iconBox}>
                  <ScanSearch size={24} className="text-[#C76D1F]" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#173124] transition-colors duration-300 group-hover:text-[#C76D1F] dark:text-white">
                    Nutrition Calculator
                  </h3>

                  <p className="mt-3 leading-7 text-gray-500 dark:text-zinc-400">
                    Real-time breakdown of macros,
                    vitamins and minerals as you
                    build your meal plan.
                    Syncs directly with major
                    health apps.
                  </p>
                </div>
              </div>
            </motion.article>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AiFeatures;
