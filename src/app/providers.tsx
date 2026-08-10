"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState, useEffect } from "react";
import AuthModal from "@/components/auth/AuthModal";
import PlatformSettingsInitializer from "@/components/common/PlatformSettingsInitializer";
import UserSettingsInitializer from "@/components/common/UserSettingsInitializer";
import { useAuthStore } from "@/store/useAuthStore";

const Providers = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const [mounted, setMounted] = useState(false);
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
          },
        },
      })
  );

  useEffect(() => {
    setMounted(true);
    initializeAuth();
  }, [initializeAuth]);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <QueryClientProvider client={queryClient}>
        <Toaster richColors position="top-right" />
        <PlatformSettingsInitializer />
        <UserSettingsInitializer />
        {children}
        {mounted && (
          <>
            <AuthModal />
            {process.env.NODE_ENV === "development" && (
              <ReactQueryDevtools initialIsOpen={false} />
            )}
          </>
        )}
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default Providers;
