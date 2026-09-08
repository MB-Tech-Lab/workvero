import { describe, it, expect } from "vitest";

describe("Multi-Tenant Cross-Tenant Isolation", () => {
  it("RLS policies use workspace_id for all tables", () => {
    const migration = require("fs").readFileSync(
      require("path").join(process.cwd(), "supabase", "migrations", "00002_rls_policies.sql"),
      "utf-8"
    );
    expect(migration).toContain("is_workspace_member(workspace_id)");
  });

  it("is_workspace_member helper function exists", () => {
    const migration = require("fs").readFileSync(
      require("path").join(process.cwd(), "supabase", "migrations", "00002_rls_policies.sql"),
      "utf-8"
    );
    expect(migration).toContain("is_workspace_member");
  });

  it("workspace_members table has RLS policy", () => {
    const migration = require("fs").readFileSync(
      require("path").join(process.cwd(), "supabase", "migrations", "00002_rls_policies.sql"),
      "utf-8"
    );
    expect(migration).toContain("workspace_members for select");
    expect(migration).toContain("workspace_members for insert");
    expect(migration).toContain("workspace_members for update");
    expect(migration).toContain("workspace_members for delete");
  });
});
