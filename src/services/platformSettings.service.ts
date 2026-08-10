import { supabase } from "@/lib/supabsae.config";
import { DEFAULT_LOGO_PATH } from "@/lib/site.config";
import {
  DEFAULT_INTEGRATION_SETTINGS,
  DEFAULT_NOTIFICATION_SETTINGS,
  DEFAULT_PERMISSIONS_SETTINGS,
  DEFAULT_SECURITY_SETTINGS,
} from "@/services/json/input-fields/settings.input";
import type {
  IntegrationSettings,
  NotificationSettings,
  PermissionsSettings,
  PlatformSettings,
  SecuritySettings,
  UpdatePlatformSettingsPayload,
} from "@/types/interface/admin/platformSettings.interface";

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  platformName: "CookConnect+",
  logoUrl: "/logo.png",
  timezone: "Asia/Kolkata (IST)",
  permissions: DEFAULT_PERMISSIONS_SETTINGS,
  notifications: DEFAULT_NOTIFICATION_SETTINGS,
  integrations: DEFAULT_INTEGRATION_SETTINGS,
  security: DEFAULT_SECURITY_SETTINGS,
};

type BasicSettingsRow = {
  id: string;
  platform_name: string;
  logo_url: string | null;
  timezone: string;
  created_at?: string | null;
  updated_at?: string | null;
};

type ExtendedSettingsRow = {
  permissions?: PermissionsSettings | null;
  notifications?: NotificationSettings | null;
  integrations?: IntegrationSettings | null;
  security?: SecuritySettings | null;
};

type PlatformSettingsRow = BasicSettingsRow & ExtendedSettingsRow;

const BASIC_SELECT = "id, platform_name, logo_url, timezone, created_at, updated_at";
const EXTENDED_SELECT = "permissions, notifications, integrations, security";

const mergeSection = <T extends object>(defaults: T, value?: Partial<T> | null): T => ({
  ...defaults,
  ...(value || {}),
});

const isMissingColumnError = (message?: string) =>
  Boolean(message && /column|does not exist|schema cache/i.test(message));

let extendedSettingsAvailable: boolean | null = null;

const mapRowToSettings = (row: PlatformSettingsRow): PlatformSettings => ({
  id: row.id,
  platformName: row.platform_name,
  logoUrl: row.logo_url?.trim() || DEFAULT_LOGO_PATH,
  timezone: row.timezone,
  permissions: mergeSection(DEFAULT_PERMISSIONS_SETTINGS, row.permissions),
  notifications: mergeSection(DEFAULT_NOTIFICATION_SETTINGS, row.notifications),
  integrations: mergeSection(DEFAULT_INTEGRATION_SETTINGS, row.integrations),
  security: mergeSection(DEFAULT_SECURITY_SETTINGS, row.security),
  updatedAt: row.updated_at ?? row.created_at ?? null,
});

const fetchBasicSettingsRow = async (): Promise<BasicSettingsRow | null> => {
  const { data, error } = await supabase
    .from("platform_settings")
    .select(BASIC_SELECT)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return (data as BasicSettingsRow | null) ?? null;
};

const fetchExtendedSettingsRow = async (
  id: string
): Promise<ExtendedSettingsRow | null> => {
  if (extendedSettingsAvailable === false) return null;

  const { data, error } = await supabase
    .from("platform_settings")
    .select(EXTENDED_SELECT)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    if (isMissingColumnError(error.message)) {
      extendedSettingsAvailable = false;
      return null;
    }
    throw error;
  }

  extendedSettingsAvailable = true;
  return (data as ExtendedSettingsRow | null) ?? null;
};

export const fetchPlatformBranding = async (): Promise<PlatformSettings> => {
  try {
    const basic = await fetchBasicSettingsRow();
    if (!basic) return DEFAULT_PLATFORM_SETTINGS;
    return mapRowToSettings(basic);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.warn("Failed to fetch platform branding:", message);
    return DEFAULT_PLATFORM_SETTINGS;
  }
};

export const fetchPlatformSettings = async (): Promise<PlatformSettings> => {
  try {
    const basic = await fetchBasicSettingsRow();
    if (!basic) return DEFAULT_PLATFORM_SETTINGS;

    const extended = await fetchExtendedSettingsRow(basic.id);
    return mapRowToSettings({ ...basic, ...(extended || {}) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.warn("Failed to fetch platform settings:", message);
    return DEFAULT_PLATFORM_SETTINGS;
  }
};

const runSettingsUpdate = async (
  id: string,
  rowPayload: Record<string, unknown>
): Promise<PlatformSettingsRow> => {
  const payloadWithTimestamp = {
    ...rowPayload,
    updated_at: new Date().toISOString(),
  };

  let { data, error } = await supabase
    .from("platform_settings")
    .update(payloadWithTimestamp)
    .eq("id", id)
    .select(BASIC_SELECT)
    .single();

  if (error && isMissingColumnError(error.message)) {
    const retryPayload = { ...rowPayload };
    delete retryPayload.updated_at;

    const retry = await supabase
      .from("platform_settings")
      .update(retryPayload)
      .eq("id", id)
      .select(BASIC_SELECT)
      .single();

    data = retry.data;
    error = retry.error;
  }

  if (error) throw error;
  if (!data) throw new Error("Settings row not found after update");

  const extended = await fetchExtendedSettingsRow(id);
  return { ...(data as BasicSettingsRow), ...(extended || {}) };
};

const runSettingsInsert = async (
  rowPayload: Record<string, unknown>
): Promise<PlatformSettingsRow> => {
  const insertPayload = {
    platform_name: DEFAULT_PLATFORM_SETTINGS.platformName,
    timezone: DEFAULT_PLATFORM_SETTINGS.timezone,
    ...rowPayload,
  };

  let { data, error } = await supabase
    .from("platform_settings")
    .insert(insertPayload)
    .select(BASIC_SELECT)
    .single();

  if (error && isMissingColumnError(error.message)) {
    const basicOnly = {
      platform_name: (insertPayload.platform_name as string) || DEFAULT_PLATFORM_SETTINGS.platformName,
      timezone: (insertPayload.timezone as string) || DEFAULT_PLATFORM_SETTINGS.timezone,
      logo_url: ((insertPayload as any).logo_url as string | null) ?? null,
    };

    const retry = await supabase
      .from("platform_settings")
      .insert(basicOnly)
      .select(BASIC_SELECT)
      .single();

    data = retry.data;
    error = retry.error;
  }

  if (error) throw error;
  if (!data) throw new Error("Failed to create settings row");

  const extended = await fetchExtendedSettingsRow((data as BasicSettingsRow).id);
  return { ...(data as BasicSettingsRow), ...(extended || {}) };
};

const upsertSettingsRow = async (
  rowPayload: Record<string, unknown>
): Promise<PlatformSettings> => {
  const existing = await fetchBasicSettingsRow();

  if (existing?.id) {
    const updated = await runSettingsUpdate(existing.id, rowPayload);
    return mapRowToSettings(updated);
  }

  const inserted = await runSettingsInsert(rowPayload);
  return mapRowToSettings(inserted);
};

export const updatePlatformSettingsSupabaseFn = async (
  payload: UpdatePlatformSettingsPayload
): Promise<PlatformSettings> =>
  upsertSettingsRow({
    platform_name: payload.platformName.trim(),
    logo_url:
      !payload.logoUrl.trim() || payload.logoUrl.trim() === DEFAULT_LOGO_PATH
        ? null
        : payload.logoUrl.trim(),
    timezone: payload.timezone,
  });

export const updatePermissionsSettingsSupabaseFn = async (
  payload: PermissionsSettings
): Promise<PlatformSettings> => {
  try {
    return await upsertSettingsRow({ permissions: payload });
  } catch (error) {
    if (isMissingColumnError(error instanceof Error ? error.message : "")) {
      throw new Error(
        "Permissions column missing. Run supabase/platform_settings.sql in Supabase SQL Editor."
      );
    }
    throw error;
  }
};

export const updateNotificationSettingsSupabaseFn = async (
  payload: NotificationSettings
): Promise<PlatformSettings> => {
  try {
    return await upsertSettingsRow({ notifications: payload });
  } catch (error) {
    if (isMissingColumnError(error instanceof Error ? error.message : "")) {
      throw new Error(
        "Notifications column missing. Run supabase/platform_settings.sql in Supabase SQL Editor."
      );
    }
    throw error;
  }
};

export const updateIntegrationSettingsSupabaseFn = async (
  payload: IntegrationSettings
): Promise<PlatformSettings> => {
  try {
    return await upsertSettingsRow({ integrations: payload });
  } catch (error) {
    if (isMissingColumnError(error instanceof Error ? error.message : "")) {
      throw new Error(
        "Integrations column missing. Run supabase/platform_settings.sql in Supabase SQL Editor."
      );
    }
    throw error;
  }
};

export const updateSecuritySettingsSupabaseFn = async (
  payload: SecuritySettings
): Promise<PlatformSettings> => {
  try {
    return await upsertSettingsRow({ security: payload });
  } catch (error) {
    if (isMissingColumnError(error instanceof Error ? error.message : "")) {
      throw new Error(
        "Security column missing. Run supabase/platform_settings.sql in Supabase SQL Editor."
      );
    }
    throw error;
  }
};

export const uploadPlatformLogoSupabaseFn = async (file: File): Promise<string> => {
  const fileExt = file.name.split(".").pop();
  const fileName = `platform-logo-${Date.now()}.${fileExt}`;

  const { error: uploadError } = await supabase.storage
    .from("profilepic-image")
    .upload(fileName, file, {
      upsert: true,
      contentType: file.type,
    });

  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from("profilepic-image").getPublicUrl(fileName);
  if (!data?.publicUrl) throw new Error("Failed to get logo URL");

  return data.publicUrl;
};
