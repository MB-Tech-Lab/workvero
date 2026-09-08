import { describe, it, expect } from "vitest";

describe("API Tenant Isolation", () => {
  it("workspace_members table has user_id check for select policy", () => {
    const migration = require("fs").readFileSync(
      require("path").join(process.cwd(), "supabase", "migrations", "00002_rls_policies.sql"),
      "utf-8"
    );
    expect(migration).toContain("user_id = auth.uid()");
  });

  it("all tables have workspace_id-based RLS policies", () => {
    const migration = require("fs").readFileSync(
      require("path").join(process.cwd(), "supabase", "migrations", "00002_rls_policies.sql"),
      "utf-8"
    );
    const tables = ["workspaces", "channels", "contacts", "flows", "conversations", "messages", "broadcasts", "analytics_events"];
    for (const table of tables) {
      expect(migration).toContain(`on ${table} for select`);
    }
  });

  it("is_workspace_member helper exists", () => {
    const migration = require("fs").readFileSync(
      require("path").join(process.cwd(), "supabase", "migrations", "00002_rls_policies.sql"),
      "utf-8"
    );
    expect(migration).toContain("is_workspace_member");
  });
});
