import { ridge } from "@/lib/ridge";

const W = 1600;
const H = 360;

const FAR = ridge({
  width: W,
  height: H,
  base: 262,
  peaks: [
    { x: 380, height: 80, width: 340 },
    { x: 1280, height: 100, width: 380 },
  ],
  roughness: 10,
  seed: 1.3,
});
const FUJI = ridge({
  width: W,
  height: H,
  base: 294,
  peaks: [{ x: 800, height: 212, width: 560 }],
  roughness: 6,
  seed: 4.1,
});
const NEAR = ridge({
  width: W,
  height: H,
  base: 338,
  peaks: [
    { x: 200, height: 56, width: 330 },
    { x: 1400, height: 70, width: 350 },
  ],
  roughness: 5,
  seed: 7.7,
});

export function Mountains({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      className={className ?? "h-full w-full"}
    >
      <circle cx="1010" cy="146" r="124" className="fill-vermilion/10" />
      <circle cx="1010" cy="146" r="70" className="fill-vermilion" />

      <path d={FAR.area} className="fill-secondary" />
      <path d={FAR.line} className="fill-none stroke-foreground/15" strokeWidth="1" />

      <path d={FUJI.area} className="fill-card" />
      <path d={FUJI.line} className="fill-none stroke-foreground/25" strokeWidth="1" />

      <path d={NEAR.area} className="fill-background" />
      <path d={NEAR.line} className="fill-none stroke-foreground/20" strokeWidth="1" />
    </svg>
  );
}
