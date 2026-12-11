import { describe, expect, it } from "bun:test";
import { koiBlobs, koiUnit, POND, POND_SMALL, type PondRect, SEGMENTS } from "./koi";

const ponds: PondRect[] = [
  { x: 0, y: 80, w: 390, h: 420 },
  { x: 0, y: 90, w: 1440, h: 460 },
  { x: 0, y: 100, w: 2560, h: 700 },
  { x: 0, y: 60, w: 1920, h: 180 },
];

describe("koi", () => {
  it("is a pure function of time", () => {
    const pond = ponds[1];
    expect(koiBlobs(POND[0], 12.5, pond, koiUnit(pond))).toEqual(
      koiBlobs(POND[0], 12.5, pond, koiUnit(pond)),
    );
  });

  it("always has the same number of blobs", () => {
    const pond = ponds[1];
    const counts = new Set(
      [0, 1, 7.3, 100, 3600].map((t) => koiBlobs(POND[1], t, pond, koiUnit(pond)).length),
    );
    expect([...counts]).toEqual([SEGMENTS + 2]);
  });

  it("keeps every head inside the pond, at any size and time", () => {
    for (const pond of ponds) {
      const unit = koiUnit(pond);
      for (const fish of [...POND, ...POND_SMALL]) {
        for (let t = 0; t < 300; t += 2.5) {
          const blobs = koiBlobs(fish, t, pond, unit);
          const head = blobs[blobs.length - 1];
          expect(head.x).toBeGreaterThanOrEqual(pond.x);
          expect(head.x).toBeLessThanOrEqual(pond.x + pond.w);
          expect(head.y).toBeGreaterThanOrEqual(pond.y);
          expect(head.y).toBeLessThanOrEqual(pond.y + pond.h);
        }
      }
    }
  });

  it("never produces NaN, even for a degenerate pond", () => {
    const pond: PondRect = { x: 0, y: 0, w: 10, h: 10 };
    for (const b of koiBlobs(POND[0], 5, pond, koiUnit(pond))) {
      expect(Number.isFinite(b.x) && Number.isFinite(b.y) && b.r > 0).toBe(true);
    }
  });

  it("clamps the unit", () => {
    expect(koiUnit({ x: 0, y: 0, w: 100, h: 100 })).toBe(18);
    expect(koiUnit({ x: 0, y: 0, w: 5000, h: 5000 })).toBe(50);
  });
});
