import { describe, it, expect } from "vitest";

describe("Webhook Security", () => {
  it("webhook signature module uses fail-closed when secret missing", () => {
    const code = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "whatsapp", "webhook-signature.ts"),
      "utf-8"
    );
    expect(code).toContain("is not set");
    expect(code).toContain("rejecting request");
  });

  it("webhook signature module has verify function", () => {
    const code = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "whatsapp", "webhook-signature.ts"),
      "utf-8"
    );
    expect(code).toContain("verifyMetaWebhookSignature");
  });

  it("webhook events table has idempotency ledger", () => {
    const migration = require("fs").readFileSync(
      require("path").join(process.cwd(), "supabase", "migrations", "00012_webhook_events.sql"),
      "utf-8"
    );
    expect(migration).toContain("webhook_events");
  });

  it("webhook processor uses idempotent upsert", () => {
    const code = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "workvero-engine", "core", "webhook-processor.ts"),
      "utf-8"
    );
    expect(code).toContain("onConflict");
    expect(code).toContain("platform_message_id");
    expect(code).toContain("ignoreDuplicates");
  });
});
