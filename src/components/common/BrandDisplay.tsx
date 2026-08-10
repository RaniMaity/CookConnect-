"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChefHat } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEFAULT_LOGO_PATH, resolveBrandLogoUrl } from "@/lib/site.config";
import { usePlatformBrandingStore } from "@/store/usePlatformBrandingStore";

interface BrandNameProps {
  className?: string;
  plusClassName?: string;
}

export function BrandName({ className, plusClassName = "text-[#C76D1F]" }: BrandNameProps) {
  const platformName = usePlatformBrandingStore((state) => state.platformName);

  if (platformName.endsWith("+")) {
    return (
      <span className={className}>
        {platformName.slice(0, -1)}
        <span className={plusClassName}>+</span>
      </span>
    );
  }

  return <span className={className}>{platformName}</span>;
}

interface BrandLogoProps {
  size?: number;
  className?: string;
  imageClassName?: string;
  showFallback?: boolean;
}

export function BrandLogo({
  size = 40,
  className,
  imageClassName = "object-contain",
  showFallback = true,
}: BrandLogoProps) {
  const logoUrl = usePlatformBrandingStore((state) => state.logoUrl);
  const platformName = usePlatformBrandingStore((state) => state.platformName);
  const resolvedLogo = resolveBrandLogoUrl(logoUrl);
  const [imageSrc, setImageSrc] = useState(resolvedLogo);

  useEffect(() => {
    setImageSrc(resolveBrandLogoUrl(logoUrl));
  }, [logoUrl]);

  if (imageSrc && showFallback) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm dark:border-white/10",
          className
        )}
        style={{ width: size, height: size }}
      >
        <Image
          src={imageSrc}
          alt={`${platformName} logo`}
          fill
          sizes={`${size}px`}
          className={imageClassName}
          priority={imageSrc === DEFAULT_LOGO_PATH}
          unoptimized={imageSrc.startsWith("http")}
          onError={() => {
            if (imageSrc !== DEFAULT_LOGO_PATH) {
              setImageSrc(DEFAULT_LOGO_PATH);
            }
          }}
        />
      </div>
    );
  }

  if (!showFallback) return null;

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl bg-[#173124]/10 text-[#173124]",
        className
      )}
      style={{ width: size, height: size }}
    >
      <ChefHat size={Math.max(16, size * 0.45)} />
    </div>
  );
}

interface BrandMarkProps {
  nameClassName?: string;
  logoSize?: number;
  logoClassName?: string;
  className?: string;
}

export function BrandMark({
  nameClassName = "text-2xl font-extrabold tracking-tight text-[#173124] dark:text-white",
  logoSize = 36,
  logoClassName,
  className,
}: BrandMarkProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <BrandLogo size={logoSize} className={logoClassName} />
      <BrandName className={nameClassName} />
    </div>
  );
}
