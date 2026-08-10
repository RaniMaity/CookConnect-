import { fetchUserProfile, updateProfileSupabaseFn } from "@/services/profile.service";
import { supabase } from "@/lib/supabsae.config";
import type {
  AdminProfile,
  UpdateAdminPasswordPayload,
  UpdateAdminProfilePayload,
} from "@/types/interface/admin/adminProfile.interface";

export const fetchAdminProfile = async (
  userId: string
): Promise<AdminProfile | null> => {
  if (!userId) return null;

  const profile = await fetchUserProfile(userId);
  if (!profile) return null;

  return {
    id: profile.id,
    auth_user_id: profile.auth_user_id,
    profilePic: profile.profilePic,
    name: profile.name,
    email: profile.email,
    bio: profile.bio,
    location: profile.location,
    role: profile.role,
    created_at: profile.created_at,
    updated_at: (profile as AdminProfile).updated_at ?? profile.created_at,
  };
};

export const updateAdminProfileSupabaseFn = async ({
  userId,
  name,
  email,
  bio,
  location,
  profilePic,
}: UpdateAdminProfilePayload) => {
  const currentProfile = await fetchUserProfile(userId);

  if (email && email !== currentProfile?.email) {
    const { error: authError } = await supabase.auth.updateUser({ email });
    if (authError) throw authError;
  }

  const data = await updateProfileSupabaseFn({
    userId,
    name,
    email,
    bio,
    location,
    profilePic,
  });

  return {
    id: data.id,
    auth_user_id: data.auth_user_id,
    profilePic: data.profilePic,
    name: data.name,
    email: data.email,
    bio: data.bio,
    location: data.location,
    role: data.role,
    created_at: data.created_at,
    updated_at: data.created_at,
  } as AdminProfile;
};

export const updateAdminPasswordSupabaseFn = async ({
  newPassword,
}: UpdateAdminPasswordPayload) => {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
  return true;
};
