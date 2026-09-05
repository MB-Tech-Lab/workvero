import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/supabase/server", () => ({
  createServiceClient: vi.fn(),
}));

vi.mock("@/lib/workvero-engine/client", () => ({
  createWorkveroEngine: vi.fn(() => ({
    webhooks: {
      parseAndProcessWebhook: vi.fn(),
    }
  })),
}));

vi.mock("@/lib/whatsapp/webhook-signature", () => ({
  verifyMetaWebhookSignature: vi.fn(() => true),
}));

vi.mock("next/server", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next/server")>();
  return {
    ...actual,
    after: vi.fn((fn) => fn()),
  };
});

import { POST } from "./meta/route";
import { createServiceClient } from "@/lib/supabase/server";

describe("webhook route tenant isolation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("POST routes webhooks based on securely stored provider configuration", async () => {
    const mockEq = vi.fn().mockReturnThis();
    const mockMaybeSingle = vi.fn().mockResolvedValue({
      data: { workspace_id: "secure-ws-id", channel_id: "channel-id" },
      error: null
    });

    vi.mocked(createServiceClient).mockResolvedValue({
      from: vi.fn((table: string) => {
        if (table === "facebook_config") {
          return {
            select: vi.fn(() => ({
              eq: mockEq,
              maybeSingle: mockMaybeSingle,
            })),
          };
        }
        return {} as any;
      }),
    } as any);

    const payload = {
      object: "page",
      entry: [{ id: "page-id" }],
    };

    const request = {
      text: async () => JSON.stringify(payload),
      headers: new Headers({ "x-hub-signature-256": "valid-sig" }),
    };

    const response = await POST(request as any);
    expect(response.status).toBe(200);

    // Ensure the query verifies the page_id from the payload against the secure config table
    expect(mockEq).toHaveBeenCalledWith("page_id", "page-id");
  });
});
