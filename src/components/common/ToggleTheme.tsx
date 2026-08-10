"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ToggleThemeProps {
  className?: string;
  iconClassName?: string;
}

export default function ToggleTheme({
  className,
  iconClassName = "h-5 w-5",
}: ToggleThemeProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      className={className}
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      disabled={!mounted}
    >
      {mounted ? (
        isDark ? <Sun className={iconClassName} /> : <Moon className={iconClassName} />
      ) : (
        <Moon className={cn(iconClassName, "opacity-0")} aria-hidden />
      )}
    </Button>
  );
}
