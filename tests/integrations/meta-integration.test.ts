import { describe, it, expect } from "vitest";

describe("Meta (Facebook/Instagram) Integration", () => {
  it("Meta webhook handler exists", async () => {
    const { POST } = await import("@/app/api/webhooks/meta/route");
    expect(typeof POST).toBe("function");
  });

  it("Facebook provider exists", async () => {
    const { FacebookProvider } = await import("@/lib/workvero-engine/providers/meta/facebook/provider");
    expect(typeof FacebookProvider).toBe("function");
  });

  it("Instagram provider exists", async () => {
    const { InstagramProvider } = await import("@/lib/workvero-engine/providers/meta/instagram/provider");
    expect(typeof InstagramProvider).toBe("function");
  });

  it("Instagram webhook parser exists", async () => {
    const { parseInstagramWebhook } = await import("@/lib/workvero-engine/providers/meta/instagram/webhook");
    expect(typeof parseInstagramWebhook).toBe("function");
  });

  it("Facebook webhook parser exists", async () => {
    const { parseFacebookWebhook } = await import("@/lib/workvero-engine/providers/meta/facebook/webhook");
    expect(typeof parseFacebookWebhook).toBe("function");
  });

  it("No Zernio references in Meta providers", () => {
    const fs = require("fs");
    const path = require("path");
    const metaDir = path.join(process.cwd(), "lib", "workvero-engine", "providers", "meta");
    const files = fs.readdirSync(metaDir, { recursive: true });
    const textFiles = files.filter((f: string) => f.endsWith(".ts"));
    for (const file of textFiles) {
      const content = fs.readFileSync(path.join(metaDir, file), "utf-8");
      expect(content.toLowerCase()).not.toContain("zernio");
    }
  });
});
