"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandName } from "@/components/common/BrandDisplay";
import { usePlatformBrandingStore } from "@/store/usePlatformBrandingStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  FaGlobe,
  FaInstagram,
  FaRss,
} from "react-icons/fa";

import { IoSend } from "react-icons/io5";

const productLinks = [
  {
    title: "Recipe Explorer",
    href: "/explore",
  },
  {
    title: "Meal Planner",
    href: "/planner",
  },
  {
    title: "Create Recipe",
    href: "/recipe/create",
  },
  {
    title: "Smart Inventory",
    href: "/inventory",
  },
];

const companyLinks = [
  {
    title: "About Us",
    href: "/about",
  },
  {
    title: "Contact",
    href: "/contact",
  },
  {
    title: "Culinary Lab",
    href: "/lab",
  },
  {
    title: "Privacy Policy",
    href: "/privacy",
  },
  {
    title: "Terms of Service",
    href: "/terms",
  },
];

const Footer = () => {
  const platformName = usePlatformBrandingStore((state) => state.platformName);

  return (
    <footer className="border-t border-gray-200 bg-[#F8F9FA] dark:border-zinc-800 dark:bg-zinc-950">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 lg:grid-cols-4">

          {/* Logo */}

          <div>

            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="CookConnect"
                width={60}
                height={60}
                className="rounded-full"
              />
              <BrandName className="text-3xl font-extrabold text-[#173124] dark:text-white" />
            </Link>

            <p className="mt-6 max-w-xs leading-7 text-gray-500 dark:text-zinc-400">
              Empowering home chefs through culinary intelligence and
              technology since 2026.
            </p>

            <div className="mt-8 flex items-center gap-4 text-[20px] text-gray-500 dark:text-zinc-400">

              <FaGlobe className="cursor-pointer transition hover:text-[#173124] dark:hover:text-white" />

              <FaInstagram className="cursor-pointer transition hover:text-[#173124] dark:hover:text-white" />

              <FaRss className="cursor-pointer transition hover:text-[#173124] dark:hover:text-white" />

            </div>

          </div>

          {/* Product */}

          <div>

            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#173124] dark:text-white">
              Product
            </h4>

            <div className="space-y-4">

              {productLinks.map((item) => (

                <Link
                  key={item.title}
                  href={item.href}
                  className="block text-gray-500 transition hover:text-[#173124] dark:text-zinc-400 dark:hover:text-white"
                >
                  {item.title}
                </Link>

              ))}

            </div>

          </div>

          {/* Company */}

          <div>

            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#173124] dark:text-white">
              Company
            </h4>

            <div className="space-y-4">

              {companyLinks.map((item) => (

                <Link
                  key={item.title}
                  href={item.href}
                  className="block text-gray-500 transition hover:text-[#173124] dark:text-zinc-400 dark:hover:text-white"
                >
                  {item.title}
                </Link>

              ))}

            </div>

          </div>

          {/* Newsletter */}

          <div>

            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#173124] dark:text-white">
              Newsletter
            </h4>

            <p className="mb-5 leading-7 text-gray-500 dark:text-zinc-400">
              Get curated recipes and kitchen tips weekly.
            </p>

            <div className="flex">

              <Input
                placeholder="Email address"
                className="rounded-r-none border-gray-300 focus-visible:ring-[#173124]"
              />

              <Button
                className="rounded-l-none bg-[#173124] hover:bg-[#214234]"
              >
                <IoSend size={18} />
              </Button>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-gray-200 pt-8 text-sm text-gray-500 dark:border-zinc-800 dark:text-zinc-400 md:flex-row">

          <p>
            © 2026 {platformName}. All rights reserved.
          </p>

          <div className="flex gap-8">

            <Link
              href="/support"
              className="hover:text-[#173124] dark:hover:text-white"
            >
              Support
            </Link>

            <Link
              href="/api"
              className="hover:text-[#173124] dark:hover:text-white"
            >
              API
            </Link>

            <Link
              href="/accessibility"
              className="hover:text-[#173124] dark:hover:text-white"
            >
              Accessibility
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;