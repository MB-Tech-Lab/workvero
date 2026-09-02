-- Add meta_whatsapp to channel platforms
ALTER TABLE channels DROP CONSTRAINT IF EXISTS channels_platform_check;
ALTER TABLE channels ADD CONSTRAINT channels_platform_check
  CHECK (platform IN ('facebook', 'instagram', 'twitter', 'telegram', 'bluesky', 'reddit', 'whatsapp', 'meta_whatsapp'));

-- Store Meta credentials for Native WhatsApp channels
create table whatsapp_config (
  id uuid primary key default uuid_generate_v4(),
  channel_id uuid not null references channels(id) on delete cascade unique,
  workspace_id uuid not null references workspaces(id) on delete cascade,
  phone_number_id text not null unique,
  access_token text not null,
  verify_token text,
  mirror_inbound_media boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger set_updated_at before update on whatsapp_config for each row execute function update_updated_at();

-- Support for WhatsApp Reactions
create table message_reactions (
  id uuid primary key default uuid_generate_v4(),
  message_id uuid not null references messages(id) on delete cascade,
  conversation_id uuid not null references conversations(id) on delete cascade,
  actor_type text not null check (actor_type in ('customer', 'agent')),
  actor_id uuid not null,
  emoji text not null,
  created_at timestamptz not null default now(),
  unique(message_id, actor_type, actor_id)
);

-- Enhance messages for native Meta features
ALTER TABLE messages
ADD COLUMN IF NOT EXISTS interactive_payload jsonb,
ADD COLUMN IF NOT EXISTS template_name text;
