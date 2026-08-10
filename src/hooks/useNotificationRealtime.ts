"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { supabase } from "@/lib/supabsae.config";
import { useAuthStore } from "@/store/useAuthStore";

export const useNotificationRealtime = () => {
  const queryClient = useQueryClient();

  const { isAuthenticate, user } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticate || !user?.auth_user_id) {
      return;
    }

    const channel = supabase
      .channel(`notifications-${user.auth_user_id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "notifications",
          filter: `receiver_id=eq.${user.auth_user_id}`,
        },
        () => {
          queryClient.invalidateQueries({
            queryKey: ["notifications"],
          });

          queryClient.invalidateQueries({
            queryKey: ["notifications-count"],
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [isAuthenticate, user?.auth_user_id, queryClient]);
};