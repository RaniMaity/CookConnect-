import type {
  IntegrationSettings,
  NotificationSettings,
  PermissionsSettings,
  SecuritySettings,
} from "@/types/interface/admin/platformSettings.interface";

export const DEFAULT_PERMISSIONS_SETTINGS: PermissionsSettings = {
  allowUserRegistration: true,
  defaultUserRole: "USER",
  allowRecipePublish: true,
  requireAdminApproval: false,
  allowComments: true,
  allowBookmarks: true,
  allowUserProfiles: true,
};

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  emailOnNewUser: true,
  emailOnNewRecipe: true,
  emailOnNewReport: true,
  emailWeeklyDigest: false,
  pushNotifications: true,
  adminAlerts: true,
};

export const DEFAULT_INTEGRATION_SETTINGS: IntegrationSettings = {
  webhookUrl: "",
  analyticsEnabled: true,
  externalApiEnabled: false,
  apiKey: "",
  recipeImportEnabled: false,
};

export const DEFAULT_SECURITY_SETTINGS: SecuritySettings = {
  requireEmailVerification: true,
  sessionTimeoutMinutes: 60,
  maxLoginAttempts: 5,
  enableTwoFactor: false,
  loginAlertEmail: true,
  passwordExpiryDays: 90,
};

export const permissionsToggleFields = [
  {
    name: "allowUserRegistration",
    label: "Allow User Registration",
    description: "Let new users sign up on the platform.",
  },
  {
    name: "allowRecipePublish",
    label: "Allow Recipe Publishing",
    description: "Users can publish recipes without restriction.",
  },
  {
    name: "requireAdminApproval",
    label: "Require Admin Approval",
    description: "New recipes must be approved before going live.",
  },
  {
    name: "allowComments",
    label: "Allow Comments",
    description: "Users can comment on recipes.",
  },
  {
    name: "allowBookmarks",
    label: "Allow Bookmarks",
    description: "Users can save recipes to their collection.",
  },
  {
    name: "allowUserProfiles",
    label: "Allow User Profiles",
    description: "Users can edit and manage their public profile.",
  },
] as const;

export const defaultRoleOptions = [
  { label: "User", value: "USER" },
  { label: "Admin", value: "ADMIN" },
] as const;

export const notificationToggleFields = [
  {
    name: "emailOnNewUser",
    label: "New User Signup",
    description: "Send email when a new user registers.",
  },
  {
    name: "emailOnNewRecipe",
    label: "New Recipe Published",
    description: "Send email when a recipe is published.",
  },
  {
    name: "emailOnNewReport",
    label: "Content Reports",
    description: "Send email when content is reported.",
  },
  {
    name: "emailWeeklyDigest",
    label: "Weekly Digest",
    description: "Send weekly platform activity summary.",
  },
  {
    name: "pushNotifications",
    label: "Push Notifications",
    description: "Enable in-app push notifications.",
  },
  {
    name: "adminAlerts",
    label: "Admin Alerts",
    description: "Send critical alerts to admin emails.",
  },
] as const;

export const integrationInputFields = [
  {
    name: "webhookUrl",
    label: "Webhook URL",
    type: "url",
    placeholder: "https://your-app.com/webhooks/cookconnect",
  },
  {
    name: "apiKey",
    label: "API Key",
    type: "password",
    placeholder: "Enter integration API key",
  },
] as const;

export const integrationToggleFields = [
  {
    name: "analyticsEnabled",
    label: "Analytics Tracking",
    description: "Enable platform analytics and reporting.",
  },
  {
    name: "externalApiEnabled",
    label: "External API Access",
    description: "Allow third-party apps to access the API.",
  },
  {
    name: "recipeImportEnabled",
    label: "Recipe Import",
    description: "Allow importing recipes from external sources.",
  },
] as const;

export const securityToggleFields = [
  {
    name: "requireEmailVerification",
    label: "Require Email Verification",
    description: "Users must verify email before login.",
  },
  {
    name: "enableTwoFactor",
    label: "Two-Factor Authentication",
    description: "Require 2FA for admin accounts.",
  },
  {
    name: "loginAlertEmail",
    label: "Login Alert Emails",
    description: "Notify users on new device login.",
  },
] as const;

export const securityNumberFields = [
  {
    name: "sessionTimeoutMinutes",
    label: "Session Timeout (minutes)",
    placeholder: "60",
  },
  {
    name: "maxLoginAttempts",
    label: "Max Login Attempts",
    placeholder: "5",
  },
  {
    name: "passwordExpiryDays",
    label: "Password Expiry (days)",
    placeholder: "90",
  },
] as const;
