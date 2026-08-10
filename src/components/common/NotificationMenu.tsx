"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ScrollArea } from "@/components/ui/scroll-area";

import {
  useNotifications,
} from "@/hooks/useNotifications";

import { Notification } from "@/types/interface/notification.interface";
import NotificationCard from "./NotificationCard";

const NotificationMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    data: notifications = [],
    isLoading,
    refetch: refetchNotifications,
  } = useNotifications();
  const unreadCount = notifications.filter((notification) => !notification.is_read).length;
  const recentNotifications = notifications.slice(0, 5);

  return (
    <DropdownMenu
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (open) {
          void refetchNotifications();
        }
      }}
    >
      <DropdownMenuTrigger
        type="button"
        aria-label="Open notifications"
        className="relative cursor-pointer rounded-full p-2.5 transition-all hover:bg-accent focus:outline-none"
      >
        <Bell size={20} className="text-foreground" />

        {unreadCount > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#C76D1F] px-1 text-[10px] font-bold text-white shadow-sm">
            {unreadCount}
          </span>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-[380px] rounded-2xl p-0 shadow-2xl bg-card border border-border overflow-hidden"
      >
        <DropdownMenuLabel className="flex items-center justify-between px-5 py-4 bg-card">
          <span className="text-base font-bold text-foreground">Notifications</span>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#C76D1F]/10 px-2.5 py-1 text-xs font-semibold text-[#C76D1F]">
              {unreadCount} New
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close notifications"
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <X size={18} />
            </button>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-border" />

        <ScrollArea className="h-[360px]">
          {isLoading && (
            <div className="p-4 space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="h-9 w-9 rounded-full bg-muted" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-3/4 bg-muted" />
                    <Skeleton className="h-3 w-1/2 bg-muted" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && recentNotifications.length === 0 && (
            <div className="p-10 text-center text-muted-foreground text-sm font-medium">
              No notifications yet.
            </div>
          )}

          {!isLoading &&
            recentNotifications.map((notification: Notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
              />
            ))}
        </ScrollArea>

        <DropdownMenuSeparator className="bg-border" />

        <div className="p-3 bg-card">
          <Link
            href="/notifications"
            className="flex w-full items-center justify-center rounded-xl border border-input bg-background px-4 py-2 text-sm font-medium transition-all hover:bg-accent active:scale-95"
          >
            View All Notifications
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NotificationMenu;
