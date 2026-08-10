import { Bell, Heart, Bookmark, MessageCircle, ChefHat } from "lucide-react";

export const getNotificationIcon = (type: string) => {
  switch (type) {
    case "LIKE":
      return Heart;
    case "BOOKMARK":
      return Bookmark;
    case "REVIEW":
      return MessageCircle;
    case "SYSTEM":
      return ChefHat;
    default:
      return Bell;
  }
};

export const getNotificationColor = (type: string) => {
  switch (type) {
    case "LIKE":
      return "text-red-500";
    case "BOOKMARK":
      return "text-yellow-500";
    case "REVIEW":
      return "text-blue-500";
    case "SYSTEM":
      return "text-[#C76D1F]";
    default:
      return "text-primary";
  }
};

export const formatNotificationTime = (dateString: string) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleString();
};