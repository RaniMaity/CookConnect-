import * as yup from "yup";

export const generalSettingsSchema = yup.object({
  platformName: yup
    .string()
    .required("Platform name is required")
    .min(2, "Platform name must be at least 2 characters"),
  timezone: yup.string().required("Timezone is required"),
  logoUrl: yup.string().default(""),
});

export const permissionsSettingsSchema = yup.object({
  allowUserRegistration: yup.boolean().required(),
  defaultUserRole: yup.mixed<"USER" | "ADMIN">().oneOf(["USER", "ADMIN"]).required(),
  allowRecipePublish: yup.boolean().required(),
  requireAdminApproval: yup.boolean().required(),
  allowComments: yup.boolean().required(),
  allowBookmarks: yup.boolean().required(),
  allowUserProfiles: yup.boolean().required(),
});

export const notificationSettingsSchema = yup.object({
  emailOnNewUser: yup.boolean().required(),
  emailOnNewRecipe: yup.boolean().required(),
  emailOnNewReport: yup.boolean().required(),
  emailWeeklyDigest: yup.boolean().required(),
  pushNotifications: yup.boolean().required(),
  adminAlerts: yup.boolean().required(),
});

export const integrationSettingsSchema = yup.object({
  webhookUrl: yup
    .string()
    .trim()
    .test("url-or-empty", "Enter a valid URL", (value) => {
      if (!value) return true;
      return yup.string().url().isValidSync(value);
    })
    .default(""),
  analyticsEnabled: yup.boolean().required(),
  externalApiEnabled: yup.boolean().required(),
  apiKey: yup.string().default(""),
  recipeImportEnabled: yup.boolean().required(),
});

export const securitySettingsSchema = yup.object({
  requireEmailVerification: yup.boolean().required(),
  sessionTimeoutMinutes: yup
    .number()
    .typeError("Session timeout must be a number")
    .min(5, "Minimum 5 minutes")
    .max(1440, "Maximum 1440 minutes")
    .required(),
  maxLoginAttempts: yup
    .number()
    .typeError("Max login attempts must be a number")
    .min(3, "Minimum 3 attempts")
    .max(20, "Maximum 20 attempts")
    .required(),
  enableTwoFactor: yup.boolean().required(),
  loginAlertEmail: yup.boolean().required(),
  passwordExpiryDays: yup
    .number()
    .typeError("Password expiry must be a number")
    .min(0, "Minimum 0 days")
    .max(365, "Maximum 365 days")
    .required(),
});
