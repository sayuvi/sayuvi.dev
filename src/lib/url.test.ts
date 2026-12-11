import { describe, expect, it } from "bun:test";
import { safeExternalUrl } from "./url";

describe("safeExternalUrl", () => {
  it("accepts https", () => {
    expect(safeExternalUrl("https://github.com/sayuvi")).toBe("https://github.com/sayuvi");
  });

  it("rejects other protocols and garbage", () => {
    for (const bad of [
      "http://example.com",
      "javascript:alert(1)",
      "data:text/html,x",
      "//evil.com",
      "nope",
      "",
    ]) {
      expect(safeExternalUrl(bad)).toBeNull();
    }
  });
});
