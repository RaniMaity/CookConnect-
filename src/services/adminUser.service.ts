import { supabase } from "@/lib/supabsae.config";
import { restoreSupabaseSession } from "@/api/api-function/auth.function";
import {
  AdminUser,
  AdminUserDetails,
  AdminUserRecipePreview,
} from "@/types/interface/admin/admin.interface";

interface GetAdminUsersParams {
  page: number;
  limit: number;
  search: string;
  role: string;
  status: string;
}

export interface AdminUsersResponse {
  users: AdminUser[];
  total: number;
}

export interface AdminUserStats {
  total: number;
  active: number;
  blocked: number;
  admins: number;
}

export const getAdminUserStatsSupabaseFn = async (): Promise<AdminUserStats> => {
  const [totalResult, activeResult, blockedResult, adminsResult] =
    await Promise.all([
      supabase.from("users").select("*", { count: "exact", head: true }),
      supabase
        .from("users")
        .select("*", { count: "exact", head: true })
        .eq("is_blocked", false),
      supabase
        .from("users")
        .select("*", { count: "exact", head: true })
        .eq("is_blocked", true),
      supabase
        .from("users")
        .select("*", { count: "exact", head: true })
        .eq("role", "ADMIN"),
    ]);

  if (totalResult.error) throw totalResult.error;
  if (activeResult.error) throw activeResult.error;
  if (blockedResult.error) throw blockedResult.error;
  if (adminsResult.error) throw adminsResult.error;

  return {
    total: totalResult.count ?? 0,
    active: activeResult.count ?? 0,
    blocked: blockedResult.count ?? 0,
    admins: adminsResult.count ?? 0,
  };
};

export const getAdminUsersSupabaseFn = async ({
  page,
  limit,
  search,
  role,
  status,
}: GetAdminUsersParams): Promise<AdminUsersResponse> => {
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from("users")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (search && search.trim()) {
    query = query.or(
      `name.ilike.%${search.trim()}%,email.ilike.%${search.trim()}%`
    );
  }

  if (role && role !== "ALL") {
    query = query.eq("role", role);
  }

  if (status && status !== "ALL") {
    query = query.eq("is_blocked", status === "BLOCKED");
  }

  const { data, count, error } = await query.range(from, to);

  if (error) throw error;

  return {
    users: (data as AdminUser[]) ?? [],
    total: count ?? 0,
  };
};

// 🟢 Optimized Block Supabase Function (Returns updated row)
export const blockUserSupabaseFn = async ({
  userId,
  isBlocked,
}: {
  userId: string | number;
  isBlocked: boolean;
}) => {
  const { data, error } = await supabase
    .from("users")
    .update({ is_blocked: isBlocked })
    .eq("id", userId)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// 🟢 Delete Supabase Function
export const deleteUserSupabaseFn = async (userId: string | number) => {
  const hasSession = await restoreSupabaseSession();
  if (!hasSession) {
    throw new Error("Admin session expired. Please log in again.");
  }

  const { data, error } = await supabase
    .from("users")
    .delete()
    .eq("id", userId)
    .select("id");

  if (error) throw error;
  if (!data?.length) {
    throw new Error("User could not be deleted. Check admin permissions or related data.");
  }

  return userId;
};

// 🟢 Bulk Block/Unblock
export const bulkBlockUsersSupabaseFn = async ({
  userIds,
  isBlocked,
}: {
  userIds: Array<string | number>;
  isBlocked: boolean;
}) => {
  if (!userIds.length) return true;

  const { error } = await supabase
    .from("users")
    .update({ is_blocked: isBlocked })
    .in("id", userIds);

  if (error) throw error;
  return true;
};

// 🟢 Bulk Delete
export const bulkDeleteUsersSupabaseFn = async (
  userIds: Array<string | number>
) => {
  if (!userIds.length) return [];

  const hasSession = await restoreSupabaseSession();
  if (!hasSession) {
    throw new Error("Admin session expired. Please log in again.");
  }

  const { data, error } = await supabase
    .from("users")
    .delete()
    .in("id", userIds)
    .select("id");

  if (error) throw error;
  if (!data?.length) {
    throw new Error("Selected users could not be deleted. Check admin permissions or related data.");
  }

  return userIds;
};

export const getAdminUserDetailsSupabaseFn = async (
  userId: string
): Promise<AdminUserDetails> => {
  const { data: profile, error: profileError } = await supabase
    .from("users")
    .select(
      "id, auth_user_id, name, email, profilePic, role, is_blocked, created_at, bio, location"
    )
    .eq("id", userId)
    .single();

  if (profileError) throw profileError;
  if (!profile) throw new Error("User not found");

  const targetAuthUserId = profile.auth_user_id || profile.id;

  const [
    recipesCountResult,
    savedRecipesCountResult,
    collectionsCountResult,
    recentRecipesResult,
  ] = await Promise.all([
    supabase
      .from("recipes")
      .select("id", { count: "exact", head: true })
      .eq("user_id", targetAuthUserId),
    supabase
      .from("recipe_bookmarks")
      .select("id", { count: "exact", head: true })
      .eq("user_id", targetAuthUserId),
    supabase
      .from("collections")
      .select("id", { count: "exact", head: true })
      .eq("user_id", profile.id),
    supabase
      .from("recipes")
      .select("id, title, image_url, publishing_status, created_at")
      .eq("user_id", targetAuthUserId)
      .order("created_at", { ascending: false })
      .limit(4),
  ]);

  if (recipesCountResult.error) throw recipesCountResult.error;
  if (savedRecipesCountResult.error) throw savedRecipesCountResult.error;
  if (collectionsCountResult.error) throw collectionsCountResult.error;
  if (recentRecipesResult.error) throw recentRecipesResult.error;

  return {
    profile: profile as AdminUser,
    recipeCount: recipesCountResult.count ?? 0,
    savedRecipeCount: savedRecipesCountResult.count ?? 0,
    collectionCount: collectionsCountResult.count ?? 0,
    recentRecipes:
      (recentRecipesResult.data as AdminUserRecipePreview[] | null) ?? [],
  };
};