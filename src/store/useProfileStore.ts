import { create } from "zustand";

export type ProfileTab = "profile" | "recipes" | "saved";

interface ProfileFormData {
  fullName: string;
  bio: string;
  location: string;
}

interface ProfileStore {
  activeTab: ProfileTab;
  setActiveTab: (tab: ProfileTab) => void;

  // 🟢 Profile Edit Form States & Actions
  isEditing: boolean;
  toggleEditing: () => void;
  closeEditing: () => void;
  formData: ProfileFormData;
  setFormData: (data: ProfileFormData) => void;
  updateFormField: (field: keyof ProfileFormData, value: string) => void;

  // 🟢 Avatar Preview States & Actions (no useState/useEffect)
  avatarPreview: string | null;
  avatarFile: File | null;
  setAvatarPreview: (preview: string | null) => void;
  setAvatarFile: (file: File | null) => void;
  isAvatarModalOpen: boolean;
  openAvatarModal: () => void;
  closeAvatarModal: () => void;
}

export const useProfileStore = create<ProfileStore>((set) => ({
  activeTab: "recipes",
  setActiveTab: (tab) => set({ activeTab: tab }),

  // Edit Mode States
  isEditing: false,
  toggleEditing: () => set((state) => ({ isEditing: !state.isEditing })),
  closeEditing: () => set({ isEditing: false }),

  // Form Data States
  formData: {
    fullName: "",
    bio: "",
    location: "",
  },
  setFormData: (data) => set({ formData: data }),
  updateFormField: (field, value) =>
    set((state) => ({
      formData: { ...state.formData, [field]: value },
    })),

  // Avatar Preview States
  avatarPreview: null,
  avatarFile: null,
  setAvatarPreview: (preview) => set({ avatarPreview: preview }),
  setAvatarFile: (file) => set({ avatarFile: file }),
  isAvatarModalOpen: false,
  openAvatarModal: () => set({ isAvatarModalOpen: true }),
  closeAvatarModal: () =>
    set({ isAvatarModalOpen: false, avatarPreview: null, avatarFile: null }),
}));
