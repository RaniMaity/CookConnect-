"use client";

import Image from "next/image";
import {
  Camera,
  Loader2,
  MapPin,
  Edit3,
  User as UserIcon,
  Check,
} from "lucide-react";
import { toast } from "sonner";

import { BlurFade } from "@/components/ui/blur-fade";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { useProfileStore, ProfileTab } from "@/store/useProfileStore";
import { useAuthStore } from "@/store/useAuthStore";
import {
  useProfile,
  useMyRecipes,
  useSavedRecipes,
} from "@/hooks/useProfileQueries";

import MyRecipes from "./myrecipe/MyRecipes";
import SavedRecipes from "./savedrecipe/SavedRecipes";
import ProfileAvatarModal from "./ProfileAvatarModal";

// Types for Supabase query results (avoid `any`)
interface RecipeStatus {
  publishing_status?: string;
  status?: string;
}

export default function ProfileTabs() {
  const { user } = useAuthStore();
  const currentUserId = user?.auth_user_id || user?.id || "";

  // Zustand global state (active tab, edit mode, form data, avatar modal)
  const {
    activeTab,
    setActiveTab,
    isEditing,
    toggleEditing,
    closeEditing,
    formData,
    setFormData,
    updateFormField,
    openAvatarModal,
  } = useProfileStore();

  const { data: profile, isLoading: isProfileLoading, isSavingProfile, updateProfile } = useProfile(currentUserId);
  const { data: myRecipes = [] } = useMyRecipes(currentUserId);
  const { data: savedRecipesData } = useSavedRecipes(currentUserId);
  const savedRecipes = (savedRecipesData as any[]) || [];

  // Dynamic Recipe Count Logic
  const publishedRecipesCount = myRecipes.filter(
    (r: RecipeStatus) => r.publishing_status === "published" || r.status === "Published"
  ).length;

  const draftRecipesCount = myRecipes.filter(
    (r: RecipeStatus) => r.publishing_status === "draft" || r.status === "Draft"
  ).length;

  // 🟢 Save Profile Handler using TanStack Query mutation
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUserId) return;

    // Validation: Full Name is required
    if (!formData.fullName.trim()) {
      toast.error("Full name is required.");
      return;
    }

    // Validation: Bio max 200 characters
    if (formData.bio.length > 200) {
      toast.error("Bio cannot exceed 200 characters.");
      return;
    }

    // Validation: Location max 50 characters
    if (formData.location.length > 50) {
      toast.error("Location cannot exceed 50 characters.");
      return;
    }

    try {
      await updateProfile({
        userId: currentUserId,
        name: formData.fullName,
        bio: formData.bio,
        location: formData.location,
      });

      // Update zustand auth store so navbar name updates instantly too
      useAuthStore.getState().updateUser({ name: formData.fullName, bio: formData.bio, location: formData.location });

      // Exit edit mode in Zustand store after successful save
      closeEditing();

      // ✅ Success Toast
      toast.success("✅ Profile updated successfully.");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update profile";
      console.error("Failed to update profile:", message);
      toast.error(message);
    }
  };

  const profileName = profile?.name || profile?.full_name || "User Profile";
  const userAvatar = profile?.profilePic || profile?.avatar_url;
  const userLocation = profile?.location;
  const userBio = profile?.bio;

  if (isProfileLoading || (!currentUserId && !profile)) {
    return (
      <div className="flex h-64 w-full items-center justify-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="animate-spin text-amber-500" size={20} />
        <span>Loading profile data...</span>
      </div>
    );
  }

  return (
    <BlurFade delay={0.1} inView className="max-w-7xl mx-auto space-y-6">
      {/* ================= TOP HEADER / PROFILE CARD ================= */}
      <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar with Camera Icon */}
            <div className="relative group">
              <div className="h-24 w-24 md:h-28 md:w-28 overflow-hidden rounded-2xl border-2 border-border shadow-md bg-muted flex items-center justify-center relative">
                {userAvatar ? (
                  <Image
                    src={userAvatar}
                    alt="Avatar"
                    width={112}
                    height={112}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary font-bold text-3xl">
                    {profileName ? profileName.charAt(0).toUpperCase() : <UserIcon size={36} />}
                  </div>
                )}
              </div>

              {/* Camera Icon → Opens Avatar Modal (Choose → Preview → Save) */}
              <button
                onClick={openAvatarModal}
                className="absolute -bottom-1 -right-1 rounded-full bg-[#173124] p-2 text-white shadow-md hover:bg-[#214534] transition cursor-pointer"
                title="Edit Profile Picture"
              >
                <Camera size={13} />
              </button>
            </div>

            <div className="space-y-2 max-w-xl">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                {profileName}
              </h1>

              {/* Bio: empty → placeholder */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {userBio && userBio.trim()
                  ? userBio
                  : "Tell others about yourself..."}
              </p>

              {/* Location: empty → "Not added yet" */}
              {userLocation && userLocation.trim() ? (
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin size={14} className="text-[#C76D1F]" />
                  {userLocation}
                </p>
              ) : (
                <p className="flex items-center gap-1.5 text-sm italic text-muted-foreground/70">
                  <MapPin size={14} />
                  Not added yet
                </p>
              )}

              {/* Dynamic Stats Row */}
              <div className="flex items-center gap-6 pt-2">
                <div>
                  <span className="text-lg font-bold text-foreground">{publishedRecipesCount}</span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Recipes
                  </span>
                </div>
                <div className="h-8 w-[1px] bg-border" />
                <div>
                  <span className="text-lg font-bold text-amber-500">{draftRecipesCount}</span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Drafts
                  </span>
                </div>
                <div className="h-8 w-[1px] bg-border" />
                <div>
                  <span className="text-lg font-bold text-foreground">{savedRecipes.length}</span>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Saved
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Edit / Cancel Button - clear UX */}
          <Button
            onClick={() => {
              // When toggling edit mode, sync current profile data into Zustand form state
              if (!isEditing && profile) {
                setFormData({
                  fullName: profile?.name || profile?.full_name || "",
                  bio: profile?.bio || "",
                  location: profile?.location || "",
                });
              }
              toggleEditing();
            }}
            variant={isEditing ? "ghost" : "outline"}
            className={`rounded-xl px-5 font-semibold cursor-pointer ${
              isEditing
                ? "text-muted-foreground hover:text-foreground hover:bg-muted border border-border"
                : "border-[#173124] text-[#173124] dark:border-amber-500 dark:text-amber-500 hover:bg-[#173124]/5"
            }`}
          >
            {isEditing ? "Cancel" : (
              <>
                <Edit3 size={15} className="mr-2" />
                Edit Profile
              </>
            )}
          </Button>
        </div>

        {/* ================= EDIT FORM (only visible in editing mode) ================= */}
        {isEditing && (
          <form onSubmit={handleSaveProfile} className="mt-6 pt-6 border-t border-border space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <Input
                  value={formData.fullName}
                  onChange={(e) => updateFormField("fullName", e.target.value)}
                  className="mt-1 h-11 rounded-xl bg-white border-border focus-visible:ring-2 focus-visible:ring-[#173124]/30 focus-visible:border-[#173124] dark:bg-zinc-900"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Location
                  <span className="ml-1 font-normal normal-case text-muted-foreground/60">
                    (max 50)
                  </span>
                </label>
                <Input
                  value={formData.location}
                  onChange={(e) => updateFormField("location", e.target.value)}
                  maxLength={50}
                  className="mt-1 h-11 rounded-xl bg-white border-border focus-visible:ring-2 focus-visible:ring-[#173124]/30 focus-visible:border-[#173124] dark:bg-zinc-900"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Bio
                <span className="ml-1 font-normal normal-case text-muted-foreground/60">
                  ({formData.bio.length}/200)
                </span>
              </label>
              <Textarea
                value={formData.bio}
                onChange={(e) => updateFormField("bio", e.target.value)}
                maxLength={200}
                className="mt-1 rounded-xl bg-white border-border focus-visible:ring-2 focus-visible:ring-[#173124]/30 focus-visible:border-[#173124] dark:bg-zinc-900"
                rows={3}
              />
            </div>

            {/* Editing Mode Actions: Cancel | Save Changes */}
            <div className="flex items-center gap-3 pt-1">
              <Button
                type="button"
                onClick={closeEditing}
                variant="outline"
                className="rounded-xl px-6 cursor-pointer"
                disabled={isSavingProfile}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="rounded-xl bg-[#173124] hover:bg-[#214534] dark:bg-[#C76D1F] px-6 cursor-pointer"
                disabled={isSavingProfile}
              >
                {isSavingProfile ? (
                  <>
                    <Loader2 size={16} className="animate-spin mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Check size={16} className="mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </div>

      {/* Avatar Edit Modal */}
      <ProfileAvatarModal />

      {/* ================= TABS ================= */}
      <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as ProfileTab)} className="w-full space-y-6">
        <div className="border-b border-border pb-1">
          <TabsList className="h-auto bg-transparent p-0 gap-8">
            <TabsTrigger
              value="recipes"
              className="rounded-none border-b-2 border-transparent px-1 pb-3 pt-2 font-bold text-muted-foreground data-[state=active]:border-[#173124] data-[state=active]:text-[#173124] dark:data-[state=active]:border-[#C76D1F] dark:data-[state=active]:text-[#C76D1F] cursor-pointer"
            >
              My Recipes
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="rounded-none border-b-2 border-transparent px-1 pb-3 pt-2 font-bold text-muted-foreground data-[state=active]:border-[#173124] data-[state=active]:text-[#173124] dark:data-[state=active]:border-[#C76D1F] dark:data-[state=active]:text-[#C76D1F] cursor-pointer"
            >
              Saved Recipes
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="recipes" className="mt-0">
          <MyRecipes />
        </TabsContent>

        <TabsContent value="saved" className="mt-0">
          <SavedRecipes />
        </TabsContent>
      </Tabs>
    </BlurFade>
  );
}