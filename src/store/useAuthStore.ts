import { create } from "zustand";
import { getCookie } from "cookies-next";
import { AuthAndModalState, User, USER_ROLE } from "@/types/interface/auth.interface";
import { getSessionUser, loginSupabaseFns, logoutSupabaseFns, restoreSupabaseSession, signupSupabaseFns } from "@/api/api-function/auth.function";

export const useAuthStore = create<AuthAndModalState>((set, get) => ({
  isAuthModalOpen: false,
  activeTab: "login",
  openAuthModal: (defaultTab = "login") => {
    set({ isAuthModalOpen: true, activeTab: defaultTab, isError: null });
  },
  closeAuthModal: () => {
    set({ isAuthModalOpen: false });
  },
  setActiveTab: (tab) => {
    set({ activeTab: tab, isError: null });
  },

  isLoading: false,
  isError: null,
  user: null,
  isAuthenticate: false,
  role: null,
  isHydrated: false,
  imagePreview: null,

  setImagePreview: (payload) => {
    set({ imagePreview: payload });
  },

  updateUser: (patch) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...patch } : state.user,
    }));
  },

  initializeAuth: () => {
    if (typeof window === "undefined") return;

    const userCookie = getCookie("cookconnect_user");
    let parsedUser: User | null = null;

    if (userCookie) {
      try {
        parsedUser = JSON.parse(userCookie as string);
      } catch (e) {
        console.error("Error parsing user cookie:", e);
      }
    }

    const tokenExists = !!getCookie("cookconnect_token");
    const userRole = (getCookie("cookconnect_role") as USER_ROLE) || null;

    set({
      user: parsedUser,
      isAuthenticate: tokenExists && !!parsedUser,
      role: userRole,
      isHydrated: true,
    });

    restoreSupabaseSession().then(() => {
      getSessionUser().then((profile) => {
        if (profile) {
          set({
            user: profile,
            role: profile.role,
            isAuthenticate: true,
          });
        } else if (tokenExists) {
          set({ user: null, role: null, isAuthenticate: false });
        }
      });
    });
  },

  signupUser: async (payload) => {
    set({ isLoading: true, isError: null });
    const result = await signupSupabaseFns(payload);
    if (!result.success) {
      set({ isLoading: false, isError: result.message });
    } else {
      set({ isLoading: false, isError: null });
    }
    return result;
  },

  loginUser: async (payload) => {
    set({ isLoading: true, isError: null });
    const result = await loginSupabaseFns(payload);
    if (result.success && result.data) {
      set({
        isLoading: false,
        user: result.data,
        role: result.data.role,
        isAuthenticate: true,
        isError: null,
      });
    } else {
      set({
        isLoading: false,
        isAuthenticate: false,
        isError: result.message,
      });
    }
    return result;
  },

  logout: async () => {
    set({ isLoading: true });
    const result = await logoutSupabaseFns();
    if (result.success) {
      set({
        isLoading: false,
        user: null,
        role: null,
        isAuthenticate: false,
        isError: null,
      });
    } else {
      set({ isLoading: false, isError: result.message });
    }
    return result;
  },
}));
