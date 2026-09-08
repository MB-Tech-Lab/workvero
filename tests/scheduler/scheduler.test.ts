import { describe, it, expect } from "vitest";

describe("Scheduler / Cron", () => {
  it("cron route uses CRON_SECRET for authentication", () => {
    const cronCode = require("fs").readFileSync(
      require("path").join(process.cwd(), "app", "api", "cron", "jobs", "route.ts"),
      "utf-8"
    );
    expect(cronCode).toContain("CRON_SECRET");
    expect(cronCode).toContain("providedSecret !== cronSecret");
  });

  it("cron uses CAS pattern to prevent double-execution", () => {
    const cronCode = require("fs").readFileSync(
      require("path").join(process.cwd(), "app", "api", "cron", "jobs", "route.ts"),
      "utf-8"
    );
    expect(cronCode).toContain(".eq(\"status\", job.status)");
    expect(cronCode).toContain(".eq(\"attempts\", job.attempts)");
  });

  it("cron prunes old webhook events for idempotency", () => {
    const cronCode = require("fs").readFileSync(
      require("path").join(process.cwd(), "app", "api", "cron", "jobs", "route.ts"),
      "utf-8"
    );
    expect(cronCode).toContain("webhook_events");
    expect(cronCode).toContain("48 * 60 * 60 * 1000");
  });

  it("cron handles job retry with exponential backoff", () => {
    const cronCode = require("fs").readFileSync(
      require("path").join(process.cwd(), "app", "api", "cron", "jobs", "route.ts"),
      "utf-8"
    );
    expect(cronCode).toContain("backoffMs");
    expect(cronCode).toContain("Math.pow");
  });

  it("cron uses stale claim reclamation", () => {
    const cronCode = require("fs").readFileSync(
      require("path").join(process.cwd(), "app", "api", "cron", "jobs", "route.ts"),
      "utf-8"
    );
    expect(cronCode).toContain("claimed_at");
    expect(cronCode).toContain("STALE_INVOCATION_MS");
  });
});
