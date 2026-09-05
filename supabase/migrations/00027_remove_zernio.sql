-- Remove Zernio runtime dependencies and legacy columns

ALTER TABLE workspaces DROP COLUMN IF EXISTS late_api_key_encrypted;

ALTER TABLE channels DROP COLUMN IF EXISTS late_account_id;

ALTER TABLE conversations DROP COLUMN IF EXISTS late_conversation_id;
