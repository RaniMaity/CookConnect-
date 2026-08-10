"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import HeroImage from "@/img/home/homebanner.png";
import styles from "@/styles/Hero.module.css";

const HERO_PHRASES = [
  { text: "Your Culinary", accent: false },
  { text: " Journey,", accent: false },
  { text: "Smarter.", accent: true, lineBreakBefore: true },
] as const;

const STEP_MS = 1200;
const HOLD_MS = 2200;
const RESET_MS = 500;

const Hero = () => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    if (isResetting) {
      const resetTimer = window.setTimeout(() => {
        setVisibleCount(0);
        setIsResetting(false);
      }, RESET_MS);

      return () => window.clearTimeout(resetTimer);
    }

    if (visibleCount < HERO_PHRASES.length) {
      const stepTimer = window.setTimeout(() => {
        setVisibleCount((count) => count + 1);
      }, STEP_MS);

      return () => window.clearTimeout(stepTimer);
    }

    const holdTimer = window.setTimeout(() => {
      setIsResetting(true);
    }, HOLD_MS);

    return () => window.clearTimeout(holdTimer);
  }, [visibleCount, isResetting]);

  return (
    <section className="relative overflow-hidden bg-[#F8F9FA] transition-all duration-300 dark:bg-zinc-950">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-full bg-[#F8F9FA] dark:bg-zinc-950 lg:w-1/2" />

        <div className="absolute right-0 top-0 hidden h-full w-1/2 overflow-hidden bg-[#2A2D2F] lg:block dark:bg-[#18181B]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_70%)]" />
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[580px] max-w-7xl flex-col items-start px-6 pt-10 pb-12 lg:min-h-[620px] lg:flex-row lg:items-center lg:px-8 lg:pt-12">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
          }}
          className="z-10 w-full lg:w-1/2"
        >
          <h1 className="max-w-[650px] text-[48px] font-extrabold leading-[1.1] tracking-tight text-[#173124] lg:text-[60px] dark:text-white">
            {HERO_PHRASES.map((phrase, index) => {
              const isVisible = index < visibleCount && !isResetting;

              return (
                <motion.span
                  key={phrase.text}
                  initial={false}
                  animate={
                    isVisible
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: 18, filter: "blur(6px)" }
                  }
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className={
                    (phrase as any).lineBreakBefore
                      ? `block ${phrase.accent ? "text-[#C76D1F]" : ""}`
                      : phrase.accent
                        ? "text-[#C76D1F]"
                        : undefined
                  }
                >
                  {phrase.text}
                </motion.span>
              );
            })}
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-8 text-gray-600 dark:text-zinc-400">
            Master the kitchen with AI-driven meal planning,
            intelligent grocery automation and personalized
            chef insights designed for the modern home.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
          }}
          className="relative mt-10 flex w-full justify-center lg:mt-0 lg:w-1/2"
        >
          <div className={styles.imageWrapper}>
            <Image
              src={HeroImage}
              alt="Healthy Bowl"
              priority
              className="relative z-20 h-auto w-[300px] md:w-[420px] xl:w-[520px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
