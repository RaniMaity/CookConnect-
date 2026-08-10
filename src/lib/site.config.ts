export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://cookconnect.vercel.app";

export const SITE_NAME = "CookConnect";

export const DEFAULT_LOGO_PATH = "/logo.png";

export const OG_IMAGE_PATH = "/og-image.jpg";

export const APPLE_TOUCH_ICON_PATH = "/apple-touch-icon.png";

export const SITE_DESCRIPTION =
  "Discover, share, and save delicious recipes from food lovers around the world. CookConnect helps you explore cuisines, create recipes, and connect with a vibrant cooking community.";

export function resolveBrandLogoUrl(logoUrl?: string | null): string {
  const trimmed = logoUrl?.trim();
  if (!trimmed) return DEFAULT_LOGO_PATH;
  return trimmed;
}
