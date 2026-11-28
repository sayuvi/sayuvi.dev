import { describe, expect, it } from "bun:test";
import { buildCsp, createNonce } from "./csp";

describe("buildCsp", () => {
  const csp = buildCsp("abc123");

  it("allows scripts only through the nonce", () => {
    expect(csp).toContain("script-src 'self' 'nonce-abc123' 'strict-dynamic'");
    expect(csp).not.toContain("script-src 'self' 'nonce-abc123' 'strict-dynamic' 'unsafe");
  });

  it("never allows eval in production, only in development", () => {
    expect(csp).not.toContain("unsafe-eval");
    expect(buildCsp("n", true)).toContain("'unsafe-eval'");
  });

  it("locks down framing, plugins and base URI", () => {
    for (const rule of [
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "default-src 'self'",
    ]) {
      expect(csp).toContain(rule);
    }
  });
});

describe("createNonce", () => {
  it("is unique and long enough", () => {
    const nonces = new Set(Array.from({ length: 50 }, createNonce));
    expect(nonces.size).toBe(50);
    expect([...nonces][0].length).toBeGreaterThanOrEqual(22);
  });
});
