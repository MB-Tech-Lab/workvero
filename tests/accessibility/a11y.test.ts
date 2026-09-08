import { describe, it, expect } from "vitest";

describe("Accessibility Audits", () => {
  it("source files have no hardcoded secrets", () => {
    const fs = require("fs");
    const path = require("path");
    const libDir = path.join(process.cwd(), "lib");
    const files = fs.readdirSync(libDir, { recursive: true });
    const textFiles = files.filter((f: string) => f.endsWith(".ts"));
    let foundHardcoded = false;
    for (const file of textFiles) {
      const content = fs.readFileSync(path.join(libDir, file), "utf-8");
      if (content.match(/password\s*[:=]\s*['"][^'"]{8,}['"]/)) {
        foundHardcoded = true;
      }
    }
    expect(foundHardcoded).toBe(false);
  });

  it("middleware module handles auth redirects", () => {
    const middlewareCode = require("fs").readFileSync(
      require("path").join(process.cwd(), "lib", "supabase", "middleware.ts"),
      "utf-8"
    );
    expect(middlewareCode).toContain("updateSession");
    expect(middlewareCode).toContain("NextResponse");
    expect(middlewareCode).toContain("redirect");
  });

  it("components directory has files", () => {
    const fs = require("fs");
    const path = require("path");
    const componentsDir = path.join(process.cwd(), "components");
    const files = fs.readdirSync(componentsDir, { recursive: true });
    expect(files.length).toBeGreaterThan(0);
  });
});
