-- Drop any inconsistent constraints if they happen to exist (idempotent)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'channels_workspace_id_late_account_id_key') THEN
        ALTER TABLE channels DROP CONSTRAINT channels_workspace_id_late_account_id_key;
    END IF;

    IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'channels_workspace_id_provider_account_id_platform_key') THEN
        ALTER TABLE channels DROP CONSTRAINT channels_workspace_id_provider_account_id_platform_key;
    END IF;

    IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'channels_workspace_provider_account_key') THEN
        ALTER TABLE channels DROP CONSTRAINT channels_workspace_provider_account_key;
    END IF;
END $$;

-- Fix provider default (remove 'zernio' default)
ALTER TABLE channels ALTER COLUMN provider DROP DEFAULT;

-- Add new proper constraint
ALTER TABLE channels ADD CONSTRAINT channels_workspace_provider_account_key UNIQUE (workspace_id, platform, provider_account_id);
