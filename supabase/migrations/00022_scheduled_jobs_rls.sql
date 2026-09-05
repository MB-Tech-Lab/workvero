-- Restrict scheduled_jobs access patterns to ensure jobs are workspace-aware

ALTER TABLE scheduled_jobs ADD COLUMN workspace_id uuid REFERENCES workspaces(id) ON DELETE CASCADE;

-- Backfill workspace_id from payload
UPDATE scheduled_jobs
SET workspace_id = (payload->>'workspaceId')::uuid
WHERE payload->>'workspaceId' IS NOT NULL;

-- Backfill from channelId if payload has it but no workspaceId
UPDATE scheduled_jobs sj
SET workspace_id = c.workspace_id
FROM channels c
WHERE sj.workspace_id IS NULL
  AND sj.payload->>'channelId' IS NOT NULL
  AND c.id = (sj.payload->>'channelId')::uuid;

-- Drop old loose policies
DROP POLICY IF EXISTS "Authenticated users can insert jobs" ON scheduled_jobs;
DROP POLICY IF EXISTS "Authenticated users can read jobs" ON scheduled_jobs;
DROP POLICY IF EXISTS "Authenticated users can update jobs" ON scheduled_jobs;

-- Create strict workspace-aware policies
CREATE POLICY "Users can view jobs in their workspaces"
  ON scheduled_jobs FOR SELECT
  USING (workspace_id IS NOT NULL AND is_workspace_member(workspace_id));

CREATE POLICY "Users can insert jobs in their workspaces"
  ON scheduled_jobs FOR INSERT
  WITH CHECK (workspace_id IS NOT NULL AND is_workspace_member(workspace_id));

CREATE POLICY "Users can update jobs in their workspaces"
  ON scheduled_jobs FOR UPDATE
  USING (workspace_id IS NOT NULL AND is_workspace_member(workspace_id));

CREATE POLICY "Users can delete jobs in their workspaces"
  ON scheduled_jobs FOR DELETE
  USING (workspace_id IS NOT NULL AND is_workspace_member(workspace_id));
