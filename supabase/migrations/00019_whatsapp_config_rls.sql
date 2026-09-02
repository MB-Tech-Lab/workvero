-- ============================================================
-- RLS POLICIES FOR NATIVE WHATSAPP CONFIG
-- Enable RLS and define policies for whatsapp_config table
-- ============================================================

ALTER TABLE whatsapp_config ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view whatsapp config in their workspaces" ON whatsapp_config;
CREATE POLICY "Users can view whatsapp config in their workspaces" ON whatsapp_config
  FOR SELECT
  USING (workspace_id IN (SELECT workspace_id FROM workspace_members WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "Users can manage whatsapp config in their workspaces" ON whatsapp_config;
CREATE POLICY "Users can manage whatsapp config in their workspaces" ON whatsapp_config
  FOR ALL
  USING (workspace_id IN (SELECT workspace_id FROM workspace_members WHERE user_id = auth.uid() AND role IN ('owner', 'admin')));
