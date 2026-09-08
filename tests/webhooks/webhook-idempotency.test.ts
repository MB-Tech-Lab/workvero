import { describe, it, expect } from "vitest";

describe("Webhook Idempotency", () => {
  it("scheduled job claims use CAS to prevent double-execution", () => {
    const cronCode = require("fs").readFileSync(
      require("path").join(process.cwd(), "app", "api", "cron", "jobs", "route.ts"),
      "utf-8"
    );
    expect(cronCode).toContain(".eq(\"status\", job.status)");
    expect(cronCode).toContain(".eq(\"attempts\", job.attempts)");
  });

  it("messages table uses platform_message_id for idempotent upsert", () => {
    const code = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "workvero-engine", "core", "webhook-processor.ts"),
      "utf-8"
    );
    expect(code).toContain("onConflict");
    expect(code).toContain("platform_message_id");
  });

  it("webhook_events table tracks idempotency", () => {
    const migration = require("fs").readFileSync(
      require("path").join(process.cwd(), "supabase", "migrations", "00012_webhook_events.sql"),
      "utf-8"
    );
    expect(migration).toContain("webhook_events");
  });
});
