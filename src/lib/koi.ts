export type Palette = "pearl" | "gold" | "ember";

export interface Koi {
  palette: Palette;
  cx: number;
  cy: number;
  ax: number;
  ay: number;
  fx: number;
  fy: number;
  phase: number;
  size: number;
}

export interface PondRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Blob {
  x: number;
  y: number;
  r: number;
  segment: number;
}

interface Point {
  x: number;
  y: number;
}

export const SEGMENTS = 20;
const LAST = SEGMENTS - 1;
const FIN_AT = 6;
const SPACING = 0.36;
const EDGE = 1.8;

const HISTORY_STEP = 0.04;
const HISTORY_MAX = 40;

export const POND: readonly Koi[] = [
  { palette: "pearl", cx: 0.2, cy: 0.3, ax: 0.2, ay: 0.3, fx: 0.21, fy: 0.17, phase: 0, size: 1 },
  { palette: "gold", cx: 0.5, cy: 0.6, ax: 0.2, ay: 0.3, fx: 0.17, fy: 0.23, phase: 2, size: 0.9 },
  { palette: "pearl", cx: 0.78, cy: 0.35, ax: 0.18, ay: 0.3, fx: 0.15, fy: 0.2, phase: 4, size: 1.1 },
  { palette: "ember", cx: 0.88, cy: 0.7, ax: 0.1, ay: 0.25, fx: 0.19, fy: 0.14, phase: 1, size: 0.85 },
];

export const POND_SMALL: readonly Koi[] = [
  { palette: "pearl", cx: 0.35, cy: 0.25, ax: 0.35, ay: 0.2, fx: 0.21, fy: 0.17, phase: 0, size: 1 },
  { palette: "gold", cx: 0.65, cy: 0.6, ax: 0.3, ay: 0.25, fx: 0.17, fy: 0.23, phase: 2, size: 0.9 },
  { palette: "ember", cx: 0.4, cy: 0.8, ax: 0.3, ay: 0.12, fx: 0.19, fy: 0.14, phase: 1, size: 0.85 },
];

export function koiUnit(pond: PondRect): number {
  return Math.min(50, Math.max(18, Math.min(pond.w * 0.07, pond.h * 0.1)));
}

function headAt(koi: Koi, t: number, pond: PondRect, pad: number): Point {
  const w = Math.max(0, pond.w - pad * 2);
  const h = Math.max(0, pond.h - pad * 2);
  return {
    x: pond.x + pad + (koi.cx + koi.ax * Math.sin(koi.fx * t + koi.phase)) * w,
    y: pond.y + pad + (koi.cy + koi.ay * Math.sin(koi.fy * t + koi.phase * 1.7)) * h,
  };
}

function spineOf(head: (t: number) => Point, time: number, spacing: number): Point[] {
  const points = [head(time)];
  let last = points[0];
  let travelled = 0;

  for (let t = time - HISTORY_STEP; points.length < SEGMENTS && t > time - HISTORY_MAX; t -= HISTORY_STEP) {
    const p = head(t);
    travelled += Math.hypot(p.x - last.x, p.y - last.y);
    last = p;
    if (travelled >= spacing) {
      points.push(p);
      travelled = 0;
    }
  }

  while (points.length < SEGMENTS) {
    const a = points[points.length - 1];
    const b = points[points.length - 2] ?? { x: a.x + spacing, y: a.y };
    const dx = a.x - b.x || spacing;
    const dy = a.y - b.y;
    const len = Math.hypot(dx, dy) || 1;
    points.push({ x: a.x + (dx / len) * spacing, y: a.y + (dy / len) * spacing });
  }
  return points;
}

function radiusAt(u: number, radius: number): number {
  const body = Math.sin(Math.PI * u ** 0.5);
  let r = radius * (0.34 + 0.66 * body) * (1 - 0.28 * u);
  if (u > 0.74) r += radius * 0.5 * Math.sin(((u - 0.74) / 0.26) * Math.PI);
  return r;
}

export function koiBlobs(koi: Koi, time: number, pond: PondRect, unit: number): Blob[] {
  const radius = unit * koi.size;
  const head = (t: number) => headAt(koi, t, pond, radius * EDGE);
  const spine = spineOf(head, time, radius * SPACING);
  const blobs: Blob[] = [];

  for (let k = LAST; k >= 0; k--) {
    const u = k / LAST;
    const ahead = spine[Math.max(0, k - 1)];
    const behind = spine[Math.min(LAST, k + 1)];
    let tx = ahead.x - behind.x;
    let ty = ahead.y - behind.y;
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    const nx = -ty;
    const ny = tx;

    const sway = radius * 0.22 * u * Math.sin(k * 0.55 - time * 3.2);
    const x = spine[k].x + nx * sway;
    const y = spine[k].y + ny * sway;
    const r = radiusAt(u, radius);

    if (k === FIN_AT) {
      const flap = 1 + 0.25 * Math.sin(time * 3);
      for (const side of [-1, 1]) {
        blobs.push({
          x: x + nx * side * r * 1.05 - tx * radius * 0.15,
          y: y + ny * side * r * 1.05 - ty * radius * 0.15,
          r: radius * 0.2 * flap,
          segment: k,
        });
      }
    }
    blobs.push({ x, y, r, segment: k });
  }
  return blobs;
}
