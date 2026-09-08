import { describe, it, expect } from "vitest";

describe("Telegram Integration", () => {
  it("telegram webhook handler exists", async () => {
    const { POST } = await import("@/app/api/webhooks/telegram/route");
    expect(typeof POST).toBe("function");
  });

  it("telegram connect route exists", async () => {
    const { POST } = await import("@/app/api/v1/telegram/connect/route");
    expect(typeof POST).toBe("function");
  });

  it("telegram provider exists", async () => {
    const { TelegramProvider } = await import("@/lib/workvero-engine/providers/telegram/provider");
    expect(typeof TelegramProvider).toBe("function");
  });

  it("telegram provider has no zernio dependency", () => {
    const code = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "workvero-engine", "providers", "telegram", "provider.ts"),
      "utf-8"
    );
    expect(code.toLowerCase()).not.toContain("zernio");
    expect(code.toLowerCase()).not.toContain("late_");
  });
});
