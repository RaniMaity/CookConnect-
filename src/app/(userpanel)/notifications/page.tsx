"use client";

import NotificationHeader from "@/components/common/NotificationHeader";
import NotificationList from "@/components/common/NotificationList";

export default function NotificationsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <NotificationHeader />
      <NotificationList />
    </main>
  );
}
