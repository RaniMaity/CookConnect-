import { supabase } from "@/lib/supabsae.config";

interface CreateNotificationPayload {
  receiverId: string;
  senderId: string;
  recipeId?: string;
  type: "LIKE" | "BOOKMARK" | "REVIEW" | "SYSTEM";
  title: string;
  message: string;
}

export const createNotificationSupabaseFn = async ({
  receiverId,
  senderId,
  recipeId,
  type,
  title,
  message,
}: CreateNotificationPayload) => {
  try {
    if (receiverId === senderId) {
      return {
        success: true,
      };
    }

    const { error } = await supabase
      .from("notifications")
      .insert({
        receiver_id: receiverId,
        sender_id: senderId,
        recipe_id: recipeId ?? null,
        type,
        title,
        message,
        is_read: false,
      });

    if (error) throw error;

    return {
      success: true,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message,
    };
  }
};

export const getNotificationsSupabaseFn = async () => {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("receiver_id", user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;

    if (!data || data.length === 0) return [];

    const senderIds = [...new Set(data.map((n) => n.sender_id))];

    const { data: users, error: usersError } = await supabase
      .from("users")
      .select("auth_user_id, name, profilePic")
      .in("auth_user_id", senderIds);

    if (usersError) console.warn("Unable to load notification senders:", usersError.message);

    const notifications = data.map((notification) => ({
      ...notification,
      users:
        users?.find(
          (u) => u.auth_user_id === notification.sender_id
        ) ?? null,
    }));

    return notifications;
  } catch (err) {
    console.error("Unable to load notifications:", err);
    throw err;
  }
};

export const getUnreadNotificationCountSupabaseFn = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return 0;

  const { count, error } = await supabase
    .from("notifications")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("receiver_id", user.id)
    .eq("is_read", false);

  if (error) throw error;

  return count ?? 0;
};

export const markNotificationReadSupabaseFn = async (
  notificationId: string
) => {
  const { error } = await supabase
    .from("notifications")
    .update({
      is_read: true,
    })
    .eq("id", notificationId);

  if (error) throw error;

  return true;
};

export const markAllNotificationsReadSupabaseFn = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  const { error } = await supabase
    .from("notifications")
    .update({
      is_read: true,
    })
    .eq("receiver_id", user.id)
    .eq("is_read", false);

  if (error) throw error;

  return true;
};

export const clearAllNotificationsSupabaseFn = async () => {
  try {
    const { data: authData } = await supabase.auth.getUser();
    if (!authData?.user) throw new Error("Unauthorized");

    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("receiver_id", authData.user.id);

    if (error) throw error;
    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.message };
  }
};
