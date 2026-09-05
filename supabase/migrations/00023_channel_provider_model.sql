-- Add generic provider connection fields to channels
ALTER TABLE channels
ADD COLUMN provider text NOT NULL DEFAULT 'zernio',
ADD COLUMN provider_account_id text;

-- Backfill legacy Zernio account IDs
UPDATE channels
SET provider_account_id = late_account_id
WHERE late_account_id IS NOT NULL;
