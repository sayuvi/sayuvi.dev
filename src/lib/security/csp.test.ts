import { describe, expect, it } from "bun:test";
import { buildCsp } from "./csp";

describe("buildCsp", () => {
  const csp = buildCsp();

  it("allows scripts only from the same origin plus inline bootstrap, never eval in production", () => {
    expect(csp).toContain("script-src 'self' 'unsafe-inline';");
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-eval'/);
  });

  it("allows eval in development only", () => {
    expect(buildCsp(true)).toMatch(/script-src[^;]*'unsafe-eval'/);
  });

  it("keeps stylesheet files same-origin and limits inline allowance to style attributes", () => {
    expect(csp).toContain("style-src-elem 'self';");
    expect(csp).toContain("style-src-attr 'unsafe-inline'");
  });

  it("locks down framing, plugins and base URI", () => {
    for (const rule of [
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "default-src 'self'",
      "upgrade-insecure-requests",
    ]) {
      expect(csp).toContain(rule);
    }
  });
});
