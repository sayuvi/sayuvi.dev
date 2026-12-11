export interface Peak {
  x: number;
  height: number;
  width: number;
}

export interface RidgeOptions {
  width: number;
  height: number;
  base: number;
  peaks: readonly Peak[];
  roughness: number;
  seed: number;
  step?: number;
}

export interface Ridge {
  area: string;
  line: string;
}

export function ridge({ width, height, base, peaks, roughness, seed, step = 8 }: RidgeOptions): Ridge {
  const points: string[] = [];

  for (let x = 0; x <= width; x += step) {
    let y = base;
    for (const p of peaks) {
      const t = Math.max(0, 1 - Math.abs(x - p.x) / p.width);
      y -= p.height * t ** 1.25;
    }
    y -=
      roughness *
      (Math.sin(x * 0.013 + seed) +
        0.5 * Math.sin(x * 0.031 + seed * 2) +
        0.25 * Math.sin(x * 0.07 + seed * 3));
    points.push(`${x},${y.toFixed(1)}`);
  }

  const line = `M${points.join(" L")}`;
  return { line, area: `${line} L${width},${height} L0,${height} Z` };
}
