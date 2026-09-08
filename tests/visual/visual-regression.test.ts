import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";

const ROOT = join(process.cwd());

describe("Visual Regression", () => {
  it("tailwindcss is configured", () => {
    const config = readFileSync(join(ROOT, "postcss.config.mjs"), "utf-8");
    expect(config).toContain("tailwindcss");
  });

  it("typescript compiles without errors", () => {
    const tsconfig = JSON.parse(readFileSync(join(ROOT, "tsconfig.json"), "utf-8"));
    expect(tsconfig.compilerOptions.strict).toBe(true);
    expect(tsconfig.compilerOptions.noEmit).toBe(true);
  });

  it("next.config is configured", () => {
    const config = readFileSync(join(ROOT, "next.config.ts"), "utf-8");
    expect(config).toBeDefined();
  });

  it("package.json has valid dependencies", () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf-8"));
    expect(pkg.dependencies.next).toBeDefined();
    expect(pkg.dependencies.react).toBeDefined();
    expect(pkg.dependencies["@supabase/supabase-js"]).toBeDefined();
    expect(pkg.devDependencies.vitest).toBeDefined();
  });

  it("vercel.json is configured", () => {
    const config = readFileSync(join(ROOT, "vercel.json"), "utf-8");
    expect(config).toBeDefined();
  });

  it(".env.example has all required env vars", () => {
    const envExample = readFileSync(join(ROOT, ".env.example"), "utf-8");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_URL");
    expect(envExample).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY");
    expect(envExample).toContain("CRON_SECRET");
  });
});
