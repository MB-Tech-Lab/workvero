import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));
vi.mock("@/lib/workspace", () => ({
  apiGetWorkspace: vi.fn(),
}));

import { GET, PUT, DELETE } from "./[flowId]/route";
import { createClient } from "@/lib/supabase/server";
import { apiGetWorkspace } from "@/lib/workspace";

describe("flows route tenant isolation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("GET rejects accessing a flow from another workspace", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn(async () => ({ data: { user: { id: "user-a" } } })) },
      from: vi.fn((table: string) => {
        if (table === "flows") {
          return {
            select: vi.fn(() => ({
              eq: vi.fn(() => ({
                eq: vi.fn(() => ({
                  single: vi.fn(async () => ({ data: null, error: { message: "Flow not found" } })),
                })),
              })),
            })),
          };
        }
        return {} as any;
      }),
    } as any);
    vi.mocked(apiGetWorkspace).mockResolvedValue({ id: "ws-a" } as any);

    const response = await GET({} as any, { params: Promise.resolve({ flowId: "flow-b" }) });

    expect(response.status).toBe(404);
    const body = await response.json();
    expect(body.error).toMatch(/flow not found/i);
  });

  it("PUT rejects updating a flow from another workspace", async () => {
    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn(async () => ({ data: { user: { id: "user-a" } } })) },
      from: vi.fn((table: string) => {
        if (table === "flows") {
          return {
            update: vi.fn(() => ({
              eq: vi.fn(() => ({
                eq: vi.fn(() => ({
                  select: vi.fn(() => ({
                    single: vi.fn(async () => ({ data: null, error: { message: "JSON object requested, multiple (or no) rows returned" } })),
                  })),
                })),
              })),
            })),
          };
        }
        return {} as any;
      }),
    } as any);
    vi.mocked(apiGetWorkspace).mockResolvedValue({ id: "ws-a" } as any);

    const response = await PUT({
      json: async () => ({ name: "test" }),
    } as any, { params: Promise.resolve({ flowId: "flow-b" }) });

    // Since .single() returns an error on 0 rows updated, it returns 500 in this route.
    expect(response.status).toBe(500);
  });
});
