-- Replace late_api_key_encrypted with provider_profile_id for explicit Zernio mapping
ALTER TABLE workspaces DROP COLUMN IF EXISTS late_api_key_encrypted;
ALTER TABLE workspaces ADD COLUMN IF NOT EXISTS provider_profile_id text;
