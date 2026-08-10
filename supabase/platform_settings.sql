-- Run this in Supabase SQL Editor to enable dynamic platform settings

CREATE TABLE IF NOT EXISTS public.platform_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform_name TEXT NOT NULL DEFAULT 'CookConnect+',
  logo_url TEXT,
  timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata (IST)',
  permissions JSONB NOT NULL DEFAULT '{
    "allowUserRegistration": true,
    "defaultUserRole": "USER",
    "allowRecipePublish": true,
    "requireAdminApproval": false,
    "allowComments": true,
    "allowBookmarks": true,
    "allowUserProfiles": true
  }'::jsonb,
  notifications JSONB NOT NULL DEFAULT '{
    "emailOnNewUser": true,
    "emailOnNewRecipe": true,
    "emailOnNewReport": true,
    "emailWeeklyDigest": false,
    "pushNotifications": true,
    "adminAlerts": true
  }'::jsonb,
  integrations JSONB NOT NULL DEFAULT '{
    "webhookUrl": "",
    "analyticsEnabled": true,
    "externalApiEnabled": false,
    "apiKey": "",
    "recipeImportEnabled": false
  }'::jsonb,
  security JSONB NOT NULL DEFAULT '{
    "requireEmailVerification": true,
    "sessionTimeoutMinutes": 60,
    "maxLoginAttempts": 5,
    "enableTwoFactor": false,
    "loginAlertEmail": true,
    "passwordExpiryDays": 90
  }'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.platform_settings (platform_name, timezone)
SELECT 'CookConnect+', 'Asia/Kolkata (IST)'
WHERE NOT EXISTS (SELECT 1 FROM public.platform_settings LIMIT 1);

ALTER TABLE public.platform_settings
  ADD COLUMN IF NOT EXISTS permissions JSONB NOT NULL DEFAULT '{
    "allowUserRegistration": true,
    "defaultUserRole": "USER",
    "allowRecipePublish": true,
    "requireAdminApproval": false,
    "allowComments": true,
    "allowBookmarks": true,
    "allowUserProfiles": true
  }'::jsonb,
  ADD COLUMN IF NOT EXISTS notifications JSONB NOT NULL DEFAULT '{
    "emailOnNewUser": true,
    "emailOnNewRecipe": true,
    "emailOnNewReport": true,
    "emailWeeklyDigest": false,
    "pushNotifications": true,
    "adminAlerts": true
  }'::jsonb,
  ADD COLUMN IF NOT EXISTS integrations JSONB NOT NULL DEFAULT '{
    "webhookUrl": "",
    "analyticsEnabled": true,
    "externalApiEnabled": false,
    "apiKey": "",
    "recipeImportEnabled": false
  }'::jsonb,
  ADD COLUMN IF NOT EXISTS security JSONB NOT NULL DEFAULT '{
    "requireEmailVerification": true,
    "sessionTimeoutMinutes": 60,
    "maxLoginAttempts": 5,
    "enableTwoFactor": false,
    "loginAlertEmail": true,
    "passwordExpiryDays": 90
  }'::jsonb;

ALTER TABLE public.platform_settings ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'platform_settings'
      AND policyname = 'Anyone can read platform settings'
  ) THEN
    CREATE POLICY "Anyone can read platform settings"
    ON public.platform_settings
    FOR SELECT
    USING (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'platform_settings'
      AND policyname = 'Authenticated users can update platform settings'
  ) THEN
    CREATE POLICY "Authenticated users can update platform settings"
    ON public.platform_settings
    FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'platform_settings'
      AND policyname = 'Authenticated users can insert platform settings'
  ) THEN
    CREATE POLICY "Authenticated users can insert platform settings"
    ON public.platform_settings
    FOR INSERT
    TO authenticated
    WITH CHECK (true);
  END IF;
END $$;
