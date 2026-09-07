# WhatsApp Schema Error — Root Cause Analysis

## The Problem
When Workvero starts and attempts to use the WhatsApp integration, it encounters the following error:
```json
{
  "code": "42703",
  "message": "column whatsapp_config.waba_id does not exist"
}
```
Additionally, the live database is missing the `is_active` column in `whatsapp_config`, and the `access_token` column is defined as `NOT NULL`, while the application's TypeScript interfaces expect it to be nullable.

## Confirmed Root Cause
Migration `00017_native_whatsapp_integration.sql` created `whatsapp_config` without `waba_id` and `is_active`, and with `access_token` set as `NOT NULL`.

Later in development, the schema was altered locally to add `waba_id` and `is_active`, and to make `access_token` nullable. TypeScript types (`lib/types/database.ts`) and application code were updated based on this uncommitted local schema. The developer failed to create and commit a SQL migration file for these changes.

Therefore, the checked-in migration history and live Supabase schema do not match the application codebase.

## Migration Used
To fix this, an idempotent migration was created (`supabase/migrations/00029_whatsapp_schema_fix.sql`):
```sql
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'whatsapp_config' AND column_name = 'waba_id') THEN
        ALTER TABLE whatsapp_config ADD COLUMN waba_id text;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'whatsapp_config' AND column_name = 'is_active') THEN
        ALTER TABLE whatsapp_config ADD COLUMN is_active boolean not null default true;
    END IF;

    ALTER TABLE whatsapp_config ALTER COLUMN access_token DROP NOT NULL;
END $$;
```

## Migration Application Status
**BLOCKED BY LOCAL DOCKER CLI.**
The user has been provided the required SQL to manually run in the Supabase Dashboard, along with the required migration history reconciliation step (`INSERT INTO supabase_migrations.schema_migrations...`).

## Cloud Verification
Verified via `supabase-js` that `whatsapp_config` in the live cloud environment has **0 rows**. This means the schema alteration is completely safe and no existing data will be corrupted.

## Final Schema (Required)
- `waba_id`: text (nullable)
- `is_active`: boolean (NOT NULL, DEFAULT true)
- `access_token`: text (nullable)

## Generated Types Verification
Types in `lib/types/database.ts` currently match the *intended* schema (with `waba_id` and `is_active`). Once the cloud SQL is applied, the database and generated types will be in perfect alignment.

## Remaining WhatsApp Blockers
1. **Migration Must Be Applied:** The SQL must be run manually due to local CLI being blocked.
2. **Meta Webhook Signature Verification:** The `META_APP_SECRET` is missing in the environment, causing webhook payload rejection.
3. **End-to-End Test:** After fixing the schema, a complete real-world WhatsApp E2E test must be conducted.
