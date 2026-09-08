import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";

const ROOT = join(process.cwd());

describe("RLS Policy Validation", () => {
  it("RLS is enabled on workspaces table", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("alter table workspaces enable row level security");
  });

  it("RLS is enabled on contacts table", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("alter table contacts enable row level security");
  });

  it("RLS is enabled on messages table", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("alter table messages enable row level security");
  });

  it("RLS is enabled on channels table", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("alter table channels enable row level security");
  });

  it("RLS is enabled on broadcasts table", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("alter table broadcasts enable row level security");
  });

  it("RLS is enabled on flow_sessions table", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("alter table flow_sessions enable row level security");
  });

  it("RLS is enabled on scheduled_jobs table", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("alter table scheduled_jobs enable row level security");
  });

  it("RLS is enabled on analytics_events table", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("alter table analytics_events enable row level security");
  });

  it("All tables have RLS policies for select", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    const tables = ["workspaces", "workspace_members", "channels", "contacts", "tags", "flows", "conversations", "messages", "broadcasts", "analytics_events", "contact_custom_fields", "flow_sessions"];
    for (const table of tables) {
      expect(migrationContent).toContain(`on ${table} for select`);
    }
  });

  it("is_workspace_member helper exists", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("is_workspace_member");
  });

  it("RLS uses workspace_id filtering for multi-tenant isolation", () => {
    const migrationContent = readFileSync(join(ROOT, "supabase", "migrations", "00002_rls_policies.sql"), "utf-8");
    expect(migrationContent).toContain("is_workspace_member(workspace_id)");
  });
});
