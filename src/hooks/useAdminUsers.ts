import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAdminUsersSupabaseFn,
  getAdminUserStatsSupabaseFn,
  blockUserSupabaseFn,
  deleteUserSupabaseFn,
  bulkBlockUsersSupabaseFn,
  bulkDeleteUsersSupabaseFn,
  getAdminUserDetailsSupabaseFn,
} from "@/services/adminUser.service";

interface UseAdminUsersParams {
  page: number;
  limit: number;
  search: string;
  role: string;
  status: string;
}

export const useAdminUserStats = () => {
  return useQuery({
    queryKey: ["admin-user-stats"],
    queryFn: getAdminUserStatsSupabaseFn,
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false,
  });
};

export const useAdminUsers = (params: UseAdminUsersParams) => {
  return useQuery({
    queryKey: [
      "admin-users",
      params.page,
      params.limit,
      params.search,
      params.role,
      params.status,
    ],
    queryFn: () => getAdminUsersSupabaseFn(params),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
  });
};

export const useAdminUserDetails = (userId: string) => {
  return useQuery({
    queryKey: ["admin-user-details", userId],
    queryFn: () => getAdminUserDetailsSupabaseFn(userId),
    enabled: !!userId,
    refetchOnWindowFocus: false,
  });
};

export const useBlockUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: blockUserSupabaseFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      queryClient.invalidateQueries({ queryKey: ["admin-user-stats"] });
      queryClient.invalidateQueries({ queryKey: ["admin-user-details"] });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUserSupabaseFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      queryClient.invalidateQueries({ queryKey: ["admin-user-stats"] });
    },
  });
};

export const useBulkBlockUsers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bulkBlockUsersSupabaseFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      queryClient.invalidateQueries({ queryKey: ["admin-user-stats"] });
      queryClient.invalidateQueries({ queryKey: ["admin-user-details"] });
    },
  });
};

export const useBulkDeleteUsers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: bulkDeleteUsersSupabaseFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      queryClient.invalidateQueries({ queryKey: ["admin-user-stats"] });
    },
  });
};