import { describe, it, expect } from "vitest";

describe("WhatsApp Integration", () => {
  it("ENCRYPTION_KEY is properly configured", () => {
    const key = process.env.ENCRYPTION_KEY;
    expect(key?.length).toBe(64);
  });

  it("webhook signature module exists", () => {
    const code = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "whatsapp", "webhook-signature.ts"),
      "utf-8"
    );
    expect(code).toContain("verifyMetaWebhookSignature");
    expect(code).toContain("is not set");
    expect(code).toContain("rejecting request");
  });

  it("template validators exist", () => {
    const code = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "whatsapp", "template-validators.ts"),
      "utf-8"
    );
    expect(code).toContain("validateTemplatePayload");
  });

  it("phone utils exist", () => {
    const code = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "whatsapp", "phone-utils.ts"),
      "utf-8"
    );
    expect(code).toContain("normalizePhone");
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
