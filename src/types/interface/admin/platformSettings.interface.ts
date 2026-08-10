export interface PermissionsSettings {
  allowUserRegistration: boolean;
  defaultUserRole: "USER" | "ADMIN";
  allowRecipePublish: boolean;
  requireAdminApproval: boolean;
  allowComments: boolean;
  allowBookmarks: boolean;
  allowUserProfiles: boolean;
}

export interface NotificationSettings {
  emailOnNewUser: boolean;
  emailOnNewRecipe: boolean;
  emailOnNewReport: boolean;
  emailWeeklyDigest: boolean;
  pushNotifications: boolean;
  adminAlerts: boolean;
}

export interface IntegrationSettings {
  webhookUrl: string;
  analyticsEnabled: boolean;
  externalApiEnabled: boolean;
  apiKey: string;
  recipeImportEnabled: boolean;
}

export interface SecuritySettings {
  requireEmailVerification: boolean;
  sessionTimeoutMinutes: number;
  maxLoginAttempts: number;
  enableTwoFactor: boolean;
  loginAlertEmail: boolean;
  passwordExpiryDays: number;
}

export interface PlatformSettings {
  id?: string;
  platformName: string;
  logoUrl: string;
  timezone: string;
  permissions: PermissionsSettings;
  notifications: NotificationSettings;
  integrations: IntegrationSettings;
  security: SecuritySettings;
  updatedAt?: string | null;
}

export interface PlatformSettingsFormValues {
  platformName: string;
  timezone: string;
  logoUrl: string;
}

export interface UpdatePlatformSettingsPayload {
  platformName: string;
  timezone: string;
  logoUrl: string;
}

export type SettingsSection =
  | "general"
  | "permissions"
  | "notifications"
  | "integrations"
  | "security";
