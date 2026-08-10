"use client";

import Image from "next/image";
import { Camera, Loader2, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useProfileStore } from "@/store/useProfileStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useProfile } from "@/hooks/useProfileQueries";
import { supabase } from "@/lib/supabsae.config";

export default function ProfileAvatarModal() {
  const { user } = useAuthStore();
  const currentUserId = user?.auth_user_id || user?.id || "";

  const { updateProfile, isSavingAvatar } = useProfile(currentUserId);

  const {
    isAvatarModalOpen,
    closeAvatarModal,
    avatarPreview,
    avatarFile,
    setAvatarPreview,
    setAvatarFile,
  } = useProfileStore();

  const isSaving = isSavingAvatar;

  const handleSelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setAvatarFile(file);
    setAvatarPreview(preview);
  };

  const handleRemovePreview = () => {
    setAvatarFile(null);
    setAvatarPreview(null);
  };

  const handleSave = async () => {
    if (!avatarFile || !currentUserId) return;

    try {
      // 1. Upload to Supabase Storage
      const fileExt = avatarFile.name.split(".").pop();
      const fileName = `avatar-${currentUserId}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("profilepic-image")
        .upload(filePath, avatarFile, { upsert: true });

      if (uploadError) throw uploadError;

      // 2. Get Public URL
      const { data: publicUrlData } = supabase.storage
        .from("profilepic-image")
        .getPublicUrl(filePath);

      const avatarUrl = publicUrlData?.publicUrl;

      if (avatarUrl) {
        // 3. Update Database using TanStack Query mutation
        await updateProfile({
          userId: currentUserId,
          profilePic: avatarUrl,
        });

        // 4. Update Zustand auth store → Navbar avatar updates instantly (no refresh)
        useAuthStore.getState().updateUser({ profilePic: avatarUrl });

        // 5. Success Toast
        toast.success("Profile updated successfully.");

        // 6. Close modal & clear preview
        closeAvatarModal();
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to update profile picture";
      console.error("Failed to upload avatar:", message);
      toast.error(message);
    }
  };

  return (
    <Dialog open={isAvatarModalOpen} onOpenChange={closeAvatarModal}>
      <DialogContent className="max-w-sm rounded-3xl p-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground">Edit Profile Picture</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose a new image or remove the current one.
          </p>
        </div>

        {/* Preview */}
        <div className="mt-5 flex flex-col items-center gap-4">
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-border bg-muted shadow-lg">
            {avatarPreview ? (
              <Image
                src={avatarPreview}
                alt="Avatar Preview"
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary">
                <Camera size={48} />
              </div>
            )}
          </div>

          <div className="w-full space-y-2.5">
            {/* Choose Image */}
            <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-muted/50 px-4 py-3 text-sm font-semibold text-foreground transition hover:border-[#173124]/40 hover:bg-muted">
              <Upload size={16} />
              {avatarPreview ? "Choose a different image" : "Choose Image"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleSelectImage}
              />
            </label>

            {/* Remove Selection (only when preview exists) */}
            {avatarPreview && (
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2 text-red-500 hover:text-red-600"
                onClick={handleRemovePreview}
                disabled={isSaving}
              >
                <Trash2 size={15} />
                Remove Selected Image
              </Button>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            className="cursor-pointer rounded-xl"
            onClick={closeAvatarModal}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="cursor-pointer rounded-xl bg-[#173124] hover:bg-[#214534] dark:bg-[#C76D1F]"
            onClick={handleSave}
            disabled={isSaving || !avatarFile}
          >
            {isSaving ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Saving...
              </>
            ) : (
              "Save"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}