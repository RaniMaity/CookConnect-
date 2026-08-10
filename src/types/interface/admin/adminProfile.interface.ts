export interface AdminProfile {
  id: string;
  auth_user_id?: string;
  profilePic?: string | null;
  name: string;
  email: string;
  bio?: string | null;
  location?: string | null;
  role?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface AdminProfileFormValues {
  name: string;
  email: string;
  bio: string;
  location: string;
}

export interface AdminPasswordFormValues {
  newPassword: string;
  confirmPassword: string;
}

export interface UpdateAdminProfilePayload {
  userId: string;
  name?: string;
  email?: string;
  bio?: string;
  location?: string;
  profilePic?: string;
}

export interface UpdateAdminPasswordPayload {
  newPassword: string;
}
