"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Star, ShieldCheck } from "lucide-react";

import avatar1 from "@/img/home/chef1.png";
import avatar2 from "@/img/home/chef2.png";
import avatar3 from "@/img/home/chef3.png";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const CommunitySection = () => {
  return (
    <section className="bg-[#173124] py-24 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-5 text-center lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Badge */}
          <motion.span
            variants={itemVariants}
            className="inline-flex rounded-full bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#D8E8DF] backdrop-blur-md"
          >
            Join The Movement
          </motion.span>

          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl"
          >
            50K+ Home Cooks.
            <br />
            <span className="text-[#C76D1F]">Infinite Inspiration.</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75"
          >
            Discover recipes, share your creations, and learn from thousands of passionate cooks around the world. Join a growing community built for food lovers.
          </motion.p>

          {/* Glowing 5-Star Rating */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex justify-center gap-1.5"
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.25, rotate: 10 }}
                transition={{ duration: 0.2 }}
              >
                <Star size={22} fill="#F59E0B" stroke="#F59E0B" className="drop-shadow-md" />
              </motion.div>
            ))}
          </motion.div>

          {/* Avatar Group */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex items-center justify-center gap-4"
          >
            <div className="flex -space-x-4">
              {[avatar1, avatar2, avatar3].map((img, idx) => (
                <Image
                  key={idx}
                  src={img}
                  alt="User Avatar"
                  className="h-14 w-14 rounded-full border-4 border-[#173124] object-cover shadow-lg transition-transform duration-300 hover:z-10 hover:scale-110"
                />
              ))}
            </div>

            <div className="text-left">
              <h4 className="text-2xl font-extrabold text-white">+49K</h4>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                Active Members
              </p>
            </div>
          </motion.div>

          {/* Verified Badge */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-emerald-400"
          >
            <ShieldCheck size={20} />
            <span className="text-white/90">Verified User Testimonials</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommunitySection;