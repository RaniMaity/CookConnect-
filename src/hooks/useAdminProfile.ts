import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/store/useAuthStore";
import {
  fetchAdminProfile,
  updateAdminProfileSupabaseFn,
  updateAdminPasswordSupabaseFn,
} from "@/services/adminProfile.service";
import type {
  UpdateAdminPasswordPayload,
  UpdateAdminProfilePayload,
} from "@/types/interface/admin/adminProfile.interface";

export const ADMIN_PROFILE_QUERY_KEY = ["admin-profile"];

export const useAdminProfile = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const userId = user?.auth_user_id || user?.id || "";

  const query = useQuery({
    queryKey: ADMIN_PROFILE_QUERY_KEY,
    queryFn: () => fetchAdminProfile(userId),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  const updateProfileMutation = useMutation({
    mutationFn: (payload: UpdateAdminProfilePayload) =>
      updateAdminProfileSupabaseFn(payload),
    onSuccess: (data) => {
      updateUser({
        name: data.name,
        email: data.email,
        bio: data.bio,
        location: data.location,
        profilePic: data.profilePic,
      });
      queryClient.invalidateQueries({ queryKey: ADMIN_PROFILE_QUERY_KEY });
    },
  });

  const updatePasswordMutation = useMutation({
    mutationFn: (payload: UpdateAdminPasswordPayload) =>
      updateAdminPasswordSupabaseFn(payload),
  });

  return {
    profile: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    userId,
    updateProfile: updateProfileMutation.mutateAsync,
    updatePassword: updatePasswordMutation.mutateAsync,
    isSavingProfile: updateProfileMutation.isPending,
    isUpdatingPassword: updatePasswordMutation.isPending,
  };
};
