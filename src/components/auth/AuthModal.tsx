"use client";

import Image from "next/image";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/store/useAuthStore";
import { usePlatformBrandingStore } from "@/store/usePlatformBrandingStore";
import { BrandName } from "@/components/common/BrandDisplay";
import LoginForm from "../LoginForm";
import SignupForm from "../SignupForm";
import loginImage from "@/img/login.png";
import signupImage from "@/img/signup.png";

const AUTH_IMAGES = {
  login: loginImage,
  signup: signupImage,
} as const;

const PANEL_COPY = {
  login: {
    title: "Cook Smarter.",
    subtitle: "Explore the next evolution of intelligent meal planning.",
    badge: "JUST ONE CLICK TO COOK",
  },
  signup: {
    title: "Eat Better.",
    subtitle: "Join a community of home chefs sharing fresh, delicious recipes.",
    badge: "START YOUR FREE JOURNEY",
  },
} as const;

const AuthModal = () => {
  const { isAuthModalOpen, closeAuthModal, activeTab, setActiveTab } = useAuthStore();
  const platformName = usePlatformBrandingStore((state) => state.platformName);
  const panel = PANEL_COPY[activeTab];
  const authImage = AUTH_IMAGES[activeTab];

  return (
    <Dialog open={isAuthModalOpen} onOpenChange={closeAuthModal}>
      <DialogContent className="w-[min(96vw,920px)] max-w-[920px] gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-2xl dark:border-[#2d4038] dark:bg-[#1f2a24] sm:max-w-[920px]">
        <Tabs
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as "login" | "signup")}
          className="flex flex-col"
        >
          {/* ── Top header + toggle (FleetFlow style) ── */}
          <div className="border-b border-border bg-card px-6 pb-5 pt-7 text-center dark:bg-[#1f2a24] dark:border-[#2d4038] sm:px-8">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-[1.65rem]">
              Welcome to <BrandName />
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
              Sign in to your account or create a new one to continue.
            </p>

            <TabsList className="mt-5 grid h-12 w-full grid-cols-2 rounded-full border border-border bg-muted/60 p-1 dark:border-[#2d4038] dark:bg-[#243530]/60">
              <TabsTrigger
                value="login"
                className="rounded-full text-sm font-semibold text-muted-foreground transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm dark:data-[state=active]:bg-[#1a2420] dark:data-[state=active]:text-[#F0B35A]"
              >
                Login
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="rounded-full text-sm font-semibold text-muted-foreground transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm dark:data-[state=active]:bg-[#1a2420] dark:data-[state=active]:text-[#F0B35A]"
              >
                Sign Up
              </TabsTrigger>
            </TabsList>
          </div>

          {/* ── Split body: image left | form right ── */}
          <div className="grid min-h-[480px] grid-cols-1 sm:grid-cols-2">
            {/* LEFT — image panel */}
            <div className="relative min-h-[200px] overflow-hidden sm:min-h-[480px]">
              <Image
                key={activeTab}
                src={authImage}
                alt={activeTab === "login" ? "Login" : "Sign up"}
                fill
                priority
                className="object-cover transition-all duration-500"
                sizes="(max-width: 640px) 100vw, 460px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

              <div className="relative flex h-full flex-col justify-between p-6 text-white sm:p-7">
                <div>
                  <p className="text-lg font-bold tracking-tight sm:text-xl">
                    <BrandName />
                  </p>
                  <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-white/75 sm:text-sm">
                    {panel.subtitle}
                  </p>
                </div>

                <div className="rounded-xl border border-white/20 bg-black/30 px-3 py-2 text-[10px] font-medium backdrop-blur-sm sm:text-xs">
                  ✓ {panel.badge}
                </div>
              </div>
            </div>

            {/* RIGHT — form panel */}
            <div className="flex flex-col justify-center overflow-y-auto bg-background px-6 py-7 dark:bg-[#1a2420] sm:px-8 sm:py-8">
              <div className="mb-6 text-center sm:text-left">
                <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                  {activeTab === "login" ? "Unlock The Kitchen" : "Join the Movement"}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {activeTab === "login"
                    ? `Access your ${platformName} dashboard`
                    : "Create your account and start cooking smarter"}
                </p>
              </div>

              <div className="auth-form-panel space-y-4 [&_input]:h-11 [&_input]:rounded-xl [&_input]:border-border [&_input]:bg-muted/40 [&_input]:text-foreground [&_input:focus]:border-[#C76D1F] [&_input:focus]:ring-1 [&_input:focus]:ring-[#C76D1F]/40 dark:[&_input]:border-[#2d4038] dark:[&_input]:bg-[#243530]/50 [&_label]:text-sm [&_label]:font-medium [&_label]:text-foreground">
                <TabsContent value="login" className="mt-0">
                  <LoginForm />
                </TabsContent>

                <TabsContent value="signup" className="mt-0">
                  <SignupForm />
                </TabsContent>
              </div>

              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-3 font-medium tracking-widest text-muted-foreground dark:bg-[#1a2420]">
                    Or
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-medium text-foreground transition hover:bg-muted dark:border-[#2d4038] dark:bg-[#243530]/40 dark:hover:bg-[#243530]/70"
              >
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
                  <path
                    fill="#FFC107"
                    d="M43.6 20.5H42V20H24v8h11.3C33.6 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12S17.4 12 24 12c3 0 5.7 1.1 7.8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"
                  />
                  <path
                    fill="#FF3D00"
                    d="M6.3 14.7l6.6 4.8C14.7 15 19 12 24 12c3 0 5.7 1.1 7.8 3l5.7-5.7C34.1 6.1 29.3 4 24 4c-7.7 0-14.4 4.3-17.7 10.7z"
                  />
                  <path
                    fill="#4CAF50"
                    d="M24 44c5.2 0 10-2 13.5-5.2l-6.2-5.2c-2.1 1.6-4.6 2.4-7.3 2.4-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.5 39.5 16.2 44 24 44z"
                  />
                  <path
                    fill="#1976D2"
                    d="M43.6 20.5H42V20H24v8h11.3c-1.1 3-3.3 5.2-6 6.8l.1-.1 6.2 5.2C35.2 40.1 44 34 44 24c0-1.3-.1-2.3-.4-3.5z"
                  />
                </svg>
                {activeTab === "login" ? "Login with Google" : "Sign up with Google"}
              </button>
            </div>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
