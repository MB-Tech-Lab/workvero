-- Fix whatsapp_config schema mismatches
DO $$
BEGIN
    -- Fix missing waba_id
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'whatsapp_config' AND column_name = 'waba_id') THEN
        ALTER TABLE whatsapp_config ADD COLUMN waba_id text;
    END IF;
    
    -- Fix missing is_active
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'whatsapp_config' AND column_name = 'is_active') THEN
        ALTER TABLE whatsapp_config ADD COLUMN is_active boolean not null default true;
    END IF;

    -- Make access_token nullable to match TypeScript (string | null)
    ALTER TABLE whatsapp_config ALTER COLUMN access_token DROP NOT NULL;
END $$;
