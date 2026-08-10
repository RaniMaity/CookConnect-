export interface AdminUser {
  id: string;
  auth_user_id: string;

  name: string;

  email: string;

  profilePic: string | null;

  role: "ADMIN" | "USER";

  is_blocked: boolean;

  created_at: string;

  bio?: string | null;
  location?: string | null;
}

export interface AdminUsersResponse {
  users: AdminUser[];

  total: number;
}

export interface AdminUserRecipePreview {
  id: string;
  title: string | null;
  image_url: string | null;
  publishing_status: string | null;
  created_at: string | null;
}

export interface AdminUserDetails {
  profile: AdminUser;
  recipeCount: number;
  savedRecipeCount: number;
  collectionCount: number;
  recentRecipes: AdminUserRecipePreview[];
}
