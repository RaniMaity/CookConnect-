export interface Notification {
  id: string;
  sender_id: string;
  receiver_id: string;
  recipe_id?: string;
  title: string;
  message: string;
  type: "LIKE" | "BOOKMARK" | "REVIEW" | "SYSTEM";
  is_read: boolean;
  created_at: string;
  users?: {
    name: string;
    profilePic?: string;
  };
}