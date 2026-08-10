import { useMutation } from "@tanstack/react-query";
import { updateUserPasswordSupabaseFn } from "@/services/profile.service";

export function useUserSettings() {
  const updatePasswordMutation = useMutation({
    mutationFn: (newPassword: string) => updateUserPasswordSupabaseFn(newPassword),
  });

  return {
    updatePassword: updatePasswordMutation.mutateAsync,
    isUpdatingPassword: updatePasswordMutation.isPending,
  };
}
