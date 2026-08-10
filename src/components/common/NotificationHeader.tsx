"use client";

import { CheckCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useMarkAllNotificationsRead,
  useClearAllNotifications,
} from "@/hooks/useNotifications";

export default function NotificationHeader() {
  const markAllRead = useMarkAllNotificationsRead();
  const clearAll = useClearAllNotifications();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-5 mb-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Notifications Center
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Stay updated with your latest activities, likes, and community reviews.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          disabled={markAllRead.isPending}
          onClick={() => markAllRead.mutate()}
          className="rounded-xl flex items-center gap-2 cursor-pointer hover:bg-accent transition-all active:scale-95"
        >
          <CheckCheck size={16} />
          Mark all as read
        </Button>

        <Button
          variant="destructive"
          size="sm"
          disabled={clearAll.isPending}
          onClick={() => clearAll.mutate()}
          className="rounded-xl flex items-center gap-2 cursor-pointer transition-all active:scale-95"
        >
          <Trash2 size={16} />
          Clear All
        </Button>
      </div>
    </div>
  );
}