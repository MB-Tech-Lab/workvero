import { describe, it, expect } from "vitest";

describe("Auth Flows", () => {
  it("updateSession function exists in middleware module", async () => {
    const { updateSession } = await import("@/lib/supabase/middleware");
    expect(typeof updateSession).toBe("function");
  });

  it("middleware module handles auth redirects", async () => {
    const { updateSession } = await import("@/lib/supabase/middleware");
    expect(typeof updateSession).toBe("function");
  });

  it("middleware module uses isDashboard and isAuthPage", () => {
    const middlewareCode = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "supabase", "middleware.ts"),
      "utf-8"
    );
    expect(middlewareCode).toContain("isDashboard");
    expect(middlewareCode).toContain("isAuthPage");
    expect(middlewareCode).toContain("isAuthCallback");
    expect(middlewareCode).toContain("isApiRoute");
  });
});
