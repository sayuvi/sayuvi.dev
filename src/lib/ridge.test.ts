import { describe, expect, it } from "bun:test";
import { ridge } from "./ridge";

const options = {
  width: 400,
  height: 100,
  base: 80,
  peaks: [{ x: 200, height: 50, width: 120 }],
  roughness: 4,
  seed: 1,
};

describe("ridge", () => {
  it("is deterministic", () => {
    expect(ridge(options)).toEqual(ridge(options));
  });

  it("closes the area along the bottom edge", () => {
    const { area, line } = ridge(options);
    expect(area.startsWith(line)).toBe(true);
    expect(area.endsWith("L400,100 L0,100 Z")).toBe(true);
  });

  it("puts the peak above the baseline", () => {
    const { line } = ridge(options);
    const ys = line
      .slice(1)
      .split(" L")
      .map((p) => Number(p.split(",")[1]));
    expect(Math.min(...ys)).toBeLessThan(50);
  });
});
