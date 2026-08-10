"use client";

import { useNotificationRealtime } from "@/hooks/useNotificationRealtime";

export default function RealtimeNotificationWrapper() {
  useNotificationRealtime();
  return null;
}