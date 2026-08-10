import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getNotificationsSupabaseFn,
  getUnreadNotificationCountSupabaseFn,
  markNotificationReadSupabaseFn,
  markAllNotificationsReadSupabaseFn,
  clearAllNotificationsSupabaseFn,
} from "@/services/notification.service";
import { useAuthStore } from "@/store/useAuthStore";

//  1. Get All Notifications Query
export const useNotifications = () => {
  const { isAuthenticate, user } = useAuthStore();
  const userId = user?.auth_user_id;

  return useQuery({
    queryKey: ["notifications", userId],
    queryFn: () => getNotificationsSupabaseFn(),
    enabled: isAuthenticate && Boolean(userId),
    refetchInterval: isAuthenticate ? 15_000 : false,
  });
};

// 2. Get Unread Count Query
export const useUnreadNotificationCount = () => {
  const { isAuthenticate, user } = useAuthStore();
  const userId = user?.auth_user_id;

  return useQuery({
    queryKey: ["notifications-count", userId],
    queryFn: () => getUnreadNotificationCountSupabaseFn(),
    enabled: isAuthenticate && Boolean(userId),
    // Realtime updates this immediately; polling keeps the badge accurate if
    // realtime is unavailable or the app reconnects after a network change.
    refetchInterval: isAuthenticate ? 15_000 : false,
  });
};

//  3. Mark Single Notification as Read Mutation
export const useMarkNotificationRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationId: string) =>
      markNotificationReadSupabaseFn(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notifications-count"] });
    },
  });
};

//  4. Mark All as Read Mutation
export const useMarkAllNotificationsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => markAllNotificationsReadSupabaseFn(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notifications-count"] });
    },
  });
};

// 5. Clear All Notifications Mutation
export const useClearAllNotifications = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => clearAllNotificationsSupabaseFn(),
    onSuccess: (response: any) => {
      if (response && !response.success) {
        throw new Error(response.message || "Failed to clear notifications");
      }
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["notifications-count"] });
    },
  });
};
