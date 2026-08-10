import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAdminCommentsSupabaseFn,
  deleteCommentSupabaseFn,
} from "@/services/adminComments.service";

interface UseAdminCommentsParams {
  page: number;
  limit: number;
}

export const useAdminComments = (params: UseAdminCommentsParams) => {
  return useQuery({
    queryKey: ["admin-comments", params.page, params.limit],
    queryFn: () => getAdminCommentsSupabaseFn(params),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useDeleteComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCommentSupabaseFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-comments"] });
    },
  });
};