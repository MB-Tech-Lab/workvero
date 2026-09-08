import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";

const ROOT = join(process.cwd());

describe("Secrets and Environment Configuration", () => {
  it("ENCRYPTION_KEY is 64 hex chars for AES-256", () => {
    expect(process.env.ENCRYPTION_KEY?.length).toBe(64);
  });

  it("META_APP_SECRET is set", () => {
    expect(process.env.META_APP_SECRET).toBe("test-secret");
  });

  it("CRON_SECRET is set", () => {
    expect(process.env.CRON_SECRET).toBe("test-cron-secret");
  });

  it(".env.example has all required env vars", () => {
    const envExample = readFileSync(join(ROOT, ".env.example"), "utf-8");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_URL");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY");
    expect(envExample).toContain("SUPABASE_SERVICE_ROLE_KEY");
    expect(envExample).toContain("CRON_SECRET");
  });

  it("client-side code does not use service role key", () => {
    const clientCode = readFileSync(join(ROOT, "lib", "supabase", "client.ts"), "utf-8");
    expect(clientCode).not.toContain("SERVICE_ROLE");
    expect(clientCode).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  });
});
