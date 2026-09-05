-- Create telegram_config table for securely storing Telegram Bot tokens

CREATE TABLE IF NOT EXISTS telegram_config (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  channel_id uuid REFERENCES channels(id) ON DELETE SET NULL,
  bot_id text NOT NULL,
  username text NOT NULL,
  bot_token text NOT NULL, -- Will be encrypted via pgsodium
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(workspace_id, bot_id)
);

-- Enable RLS
ALTER TABLE telegram_config ENABLE ROW LEVEL SECURITY;

-- Policies for telegram_config
CREATE POLICY "Users can view their workspace's telegram config"
  ON telegram_config FOR SELECT
  USING (
    workspace_id IN (
      SELECT workspace_id FROM workspace_members
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Workspace admins can manage telegram config"
  ON telegram_config FOR ALL
  USING (
    workspace_id IN (
      SELECT workspace_id FROM workspace_members
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  )
  WITH CHECK (
    workspace_id IN (
      SELECT workspace_id FROM workspace_members
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );
