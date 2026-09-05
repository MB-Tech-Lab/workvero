import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(),
}));
vi.mock("@/lib/workspace", () => ({
  apiGetWorkspace: vi.fn(),
}));

import { GET } from "./route";
import { createClient } from "@/lib/supabase/server";
import { apiGetWorkspace } from "@/lib/workspace";

describe("contacts route tenant isolation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("GET fetches contacts only for the active workspace", async () => {
    const mockEq = vi.fn().mockReturnThis();
    const mockOrder = vi.fn().mockReturnThis();
    const mockRange = vi.fn().mockResolvedValue({ data: [], error: null, count: 0 });

    vi.mocked(createClient).mockResolvedValue({
      auth: { getUser: vi.fn(async () => ({ data: { user: { id: "user-a" } } })) },
      from: vi.fn((table: string) => {
        if (table === "contacts") {
          return {
            select: vi.fn(() => ({
              eq: mockEq,
              order: mockOrder,
              range: mockRange,
            })),
          };
        }
        return {} as any;
      }),
    } as any);
    vi.mocked(apiGetWorkspace).mockResolvedValue({ id: "ws-a" } as any);

    const response = await GET({
      nextUrl: {
        searchParams: new URLSearchParams(""),
      },
    } as any);

    expect(response.status).toBe(200);
    // Ensure the query includes a filter for the active workspace
    expect(mockEq).toHaveBeenCalledWith("workspace_id", "ws-a");
  });
});
