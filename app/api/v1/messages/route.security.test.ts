import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));
vi.mock("@/lib/workspace", () => ({
  apiGetWorkspace: vi.fn(),
}));
vi.mock("@/lib/workvero-engine", () => ({
  createWorkveroEngine: vi.fn(),
}));

import { GET, POST } from "./route";
import { createClient } from "@/lib/supabase/server";
import { apiGetWorkspace } from "@/lib/workspace";

describe("message route tenant isolation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("GET rejects conversations not in the selected workspace", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn(async () => ({ data: { user: { id: "user-a" } } })) },
      from: vi.fn((table: string) => {
        if (table === "conversations") {
          return {
            select: vi.fn(() => ({
              eq: vi.fn(() => ({
                eq: vi.fn(() => ({
                  maybeSingle: vi.fn(async () => ({ data: null, error: null })),
                })),
              })),
            })),
          };
        }
        if (table === "messages") {
          return {
            select: vi.fn(() => ({
              eq: vi.fn(() => ({
                order: vi.fn(async () => ({ data: [{ id: "m-b" }], error: null })),
              })),
            })),
          };
        }
        return {} as any;
      }),
    } as any);
    vi.mocked(apiGetWorkspace).mockResolvedValue({ id: "ws-a" } as any);

    const response = await GET({
      nextUrl: {
        searchParams: new URLSearchParams("conversationId=conv-b"),
      },
    } as any);

    expect(response.status).toBe(404);
    const body = await response.json();
    expect(body.error).toMatch(/conversation not found/i);
  });

  it("POST rejects sending via a conversation from another workspace", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn(async () => ({ data: { user: { id: "user-a" } } })) },
      from: vi.fn((table: string) => {
        if (table === "conversations") {
          return {
            select: vi.fn(() => ({
              eq: vi.fn(() => ({
                eq: vi.fn(() => ({
                  maybeSingle: vi.fn(async () => ({ data: null, error: null })),
                })),
              })),
            })),
          };
        }
        return {} as any;
      }),
    } as any);
    vi.mocked(apiGetWorkspace).mockResolvedValue({ id: "ws-a" } as any);

    const response = await POST({
      json: async () => ({ conversationId: "conv-b", text: "hello" }),
    } as any);

    expect(response.status).toBe(404);
    const body = await response.json();
    expect(body.error).toMatch(/conversation not found/i);
  });
});
