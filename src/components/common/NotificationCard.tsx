"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useMarkNotificationRead } from "@/hooks/useNotifications";
import { Notification } from "@/types/interface/notification.interface";
import { formatNotificationTime, getNotificationColor, getNotificationIcon } from "@/services/helper/notification.helper";


interface NotificationCardProps {
  notification: Notification;
}

export default function NotificationCard({
  notification,
}: NotificationCardProps) {
  const markRead = useMarkNotificationRead();

  const handleClick = async () => {
    if (!notification.is_read) {
      await markRead.mutateAsync(notification.id);
    }
  };

  // Type-safe fix for rendering dynamic icon components
  const Icon = getNotificationIcon(notification.type) as any;
  const colorClass = getNotificationColor(notification.type);

  const targetHref = notification.recipe_id
    ? `/recipe/${notification.recipe_id}`
    : "/notifications";

  return (
    <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
      <Link
        href={targetHref}
        onClick={handleClick}
        className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-muted/60"
      >
        <div className={`mt-0.5 ${colorClass}`}>
          {Icon && <Icon size={18} />}
        </div>

        <div className="flex-1 space-y-1">
          <h4 className="text-sm font-semibold text-foreground leading-tight">
            {notification.title}
          </h4>

          <p className="text-xs text-muted-foreground leading-relaxed">
            {notification.message}
          </p>

          {notification.users?.name && (
            <p className="text-[11px] font-medium text-muted-foreground/80">
              By {notification.users.name}
            </p>
          )}

          <p className="text-[10px] text-muted-foreground/60 pt-0.5">
            {formatNotificationTime(notification.created_at)}
          </p>
        </div>

        {!notification.is_read && (
          <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#C76D1F] shrink-0" />
        )}
      </Link>
    </motion.div>
  );
}