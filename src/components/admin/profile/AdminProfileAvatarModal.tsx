"use client";

import Image from "next/image";
import { useState } from "react";
import { Camera, Loader2, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/useAuthStore";
import { useProfile } from "@/hooks/useProfileQueries";
import { ADMIN_PROFILE_QUERY_KEY } from "@/hooks/useAdminProfile";
import { supabase } from "@/lib/supabsae.config";
import type { AdminProfile } from "@/types/interface/admin/adminProfile.interface";

interface AdminProfileAvatarModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AdminProfileAvatarModal({
  open,
  onOpenChange,
}: AdminProfileAvatarModalProps) {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const currentUserId = user?.auth_user_id || user?.id || "";

  const { updateProfile, isSavingAvatar } = useProfile(currentUserId);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const isSaving = isUploading || isSavingAvatar;

  const resetSelection = () => {
    setAvatarFile(null);
    setAvatarPreview(null);
  };

  const handleClose = () => {
    resetSelection();
    onOpenChange(false);
  };

  const handleSelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
    e.target.value = "";
  };

  const handleRemovePreview = () => {
    resetSelection();
  };

  const handleSave = async () => {
    if (!avatarFile || !currentUserId) return;

    setIsUploading(true);

    try {
      const fileExt = avatarFile.name.split(".").pop();
      const fileName = `avatar-${currentUserId}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("profilepic-image")
        .upload(filePath, avatarFile, {
          upsert: true,
          contentType: avatarFile.type,
        });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from("profilepic-image")
        .getPublicUrl(filePath);

      const avatarUrl = publicUrlData?.publicUrl;
      if (!avatarUrl) throw new Error("Failed to get image URL");

      await updateProfile({
        userId: currentUserId,
        profilePic: avatarUrl,
      });

      useAuthStore.getState().updateUser({ profilePic: avatarUrl });

      queryClient.setQueryData<AdminProfile | null>(ADMIN_PROFILE_QUERY_KEY, (old) =>
        old ? { ...old, profilePic: avatarUrl } : old
      );
      await queryClient.invalidateQueries({ queryKey: ADMIN_PROFILE_QUERY_KEY });

      toast.success("Profile updated successfully.");
      handleClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to update profile picture";
      console.error("Failed to upload avatar:", message);
      toast.error(message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value) handleClose();
        else onOpenChange(value);
      }}
    >
      <DialogContent className="max-w-sm rounded-3xl p-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-[#173124]">Edit Profile Picture</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Choose a new image or remove the current one.
          </p>
        </div>

        <div className="mt-5 flex flex-col items-center gap-4">
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-[#E5E7EB] bg-[#F3F4F6] shadow-lg">
            {avatarPreview ? (
              <Image
                src={avatarPreview}
                alt="Avatar Preview"
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#173124]/10 text-[#173124]">
                <Camera size={48} />
              </div>
            )}
          </div>

          <div className="w-full space-y-2.5">
            <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#E5E7EB] bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-[#374151] transition hover:border-[#173124]/30">
              <Upload size={16} />
              {avatarPreview ? "Choose a different image" : "Choose Image"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={isSaving}
                onChange={handleSelectImage}
              />
            </label>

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

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            className="rounded-xl cursor-pointer"
            onClick={handleClose}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className="rounded-xl bg-[#173124] hover:bg-[#214235] cursor-pointer"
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
