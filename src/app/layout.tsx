import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import RealtimeNotificationWrapper from "@/components/common/RealtimeNotificationWrapper";
import {
  APPLE_TOUCH_ICON_PATH,
  OG_IMAGE_PATH,
  SITE_DESCRIPTION,
  SITE_URL,
} from "@/lib/site.config";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "CookConnect - Share & Discover Recipes",
    template: "%s | CookConnect",
  },

  description: SITE_DESCRIPTION,

  keywords: [
    "CookConnect",
    "recipes",
    "recipe sharing",
    "cooking",
    "food",
    "meal planning",
    "healthy recipes",
    "home cooking",
    "chef community",
    "Indian recipes",
    "desserts",
    "breakfast recipes",
    "lunch recipes",
    "dinner recipes",
    "food lovers",
  ],

  authors: [
    {
      name: "CookConnect Team",
    },
  ],

  creator: "CookConnect",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "CookConnect - Share & Discover Recipes",
    description:
      "Explore thousands of recipes, share your own creations, and connect with passionate food lovers worldwide.",
    url: SITE_URL,
    siteName: "CookConnect",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "CookConnect",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "CookConnect - Share & Discover Recipes",
    description:
      "Discover, cook, and share amazing recipes with the CookConnect community.",
    images: [OG_IMAGE_PATH],
  },

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.ico",
    apple: APPLE_TOUCH_ICON_PATH,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <RealtimeNotificationWrapper />
          {children}
        </Providers>
      </body>
    </html>
  );
}
