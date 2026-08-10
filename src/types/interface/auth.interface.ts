// USER_ROLE Enum definition
export enum USER_ROLE {
  ADMIN = "ADMIN",
  USER = "USER",
}

// Login Payload Interface
export interface LoginPayload {
  email: string;
  password: string;
}

// Signup Payload Interface (Simplified: name, email, password only)
export interface SignupPayload {
  profilePic: any;
  name: string;
  email: string;
  password: string;
  role?: USER_ROLE;
}

// Database User Model (Matches Supabase `users` table)
export interface User {
  id: string; // uuid (PRIMARY KEY)
  auth_user_id?: string; // auth.users.id
  created_at?: string; // timestamptz
  name: string; // text
  email: string; // text
  role?: USER_ROLE | string | null; // text
  profilePic?: string | null; // text (matches 'profilePic' column)
  bio?: string | null; // text
  location?: string | null; // text
  phone?: string | null; // text
}

// Combined Auth and Modal State Interface
export interface AuthAndModalState {
  // Modal state
  isAuthModalOpen: boolean;
  openAuthModal: (defaultTab?: "login" | "signup") => void;
  closeAuthModal: () => void;
  activeTab: "login" | "signup";
  setActiveTab: (tab: "login" | "signup") => void;

  // Auth state
  isLoading: boolean;
  isError: string | null;
  user: User | null; // Logged in user profile
  role: USER_ROLE | string | null; // Clean role typing without CookieValueTypes
  isAuthenticate: boolean;
  isHydrated: boolean;
  imagePreview: string | null;
  setImagePreview: (payload: string | null) => void;
  updateUser: (patch: Partial<User>) => void;
  initializeAuth: () => void;

  // Auth Action Functions
  signupUser: (
    payload: SignupPayload
  ) => Promise<{ success: boolean; message: string; data?: any }>;
  loginUser: (
    payload: LoginPayload
  ) => Promise<{ success: boolean; message: string; data?: any }>;
  logout: () => Promise<{ success: boolean; message: string }>;
}
