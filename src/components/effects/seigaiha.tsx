import { cn } from "@/lib/utils";

const TILE_W = 40;
const TILE_H = 20;
const RINGS = [20, 15, 10, 5];
const CENTERS: readonly [number, number][] = [
  [20, -10],
  [0, 0],
  [40, 0],
  [20, 10],
  [0, 20],
  [40, 20],
  [20, 30],
];

const PAGE_BG = "#0b0a09";
const LINE = "rgba(236,232,221,0.1)";

function buildTile(): string {
  const circles = CENTERS.flatMap(([cx, cy]) =>
    RINGS.map((r, i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i === 0 ? PAGE_BG : "none"}"/>`),
  ).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE_W}" height="${TILE_H}" viewBox="0 0 ${TILE_W} ${TILE_H}"><g stroke="${LINE}" stroke-width="0.6">${circles}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const TILE = buildTile();
const FADE = "radial-gradient(75% 80% at 100% 0%, #000 0%, transparent 100%)";

export function Seigaiha({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage: TILE,
        backgroundSize: `${TILE_W * 1.6}px ${TILE_H * 1.6}px`,
        maskImage: FADE,
        WebkitMaskImage: FADE,
      }}
    />
  );
}
