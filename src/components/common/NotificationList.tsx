"use client";

import { useNotifications } from "@/hooks/useNotifications";

import { Notification } from "@/types/interface/notification.interface";
import { Skeleton } from "@/components/ui/skeleton";
import NotificationCard from "./NotificationCard";

export default function NotificationList() {
  const { data: notifications = [], isLoading } = useNotifications();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="flex items-center gap-4 p-5 rounded-2xl border border-border bg-card shadow-xs"
          >
            <Skeleton className="h-10 w-10 rounded-full bg-muted" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-1/3 bg-muted" />
              <Skeleton className="h-3 w-3/4 bg-muted" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <p className="text-base font-semibold text-foreground">
          No notifications found
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          When people interact with your recipes, you'll see them here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notifications.map((notification: Notification) => (
        <div
          key={notification.id}
          className="rounded-2xl border border-border bg-card overflow-hidden shadow-xs transition-all duration-300 hover:shadow-md hover:border-primary/30"
        >
          <NotificationCard notification={notification} />
        </div>
      ))}
    </div>
  );
}