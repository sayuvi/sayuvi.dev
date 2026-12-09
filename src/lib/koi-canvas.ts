import { type Koi, koiBlobs, koiUnit, type Palette, type PondRect } from "./koi";

const CELL_GAP = 1;

const hash = (i: number, j: number) => {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const shade = (r: number, g: number, b: number, light: number) =>
  `rgb(${Math.round(r * light)},${Math.round(g * light)},${Math.round(b * light)})`;

function cellColor(palette: Palette, i: number, j: number, segment: number, fishIndex: number): string {
  const noise = hash(i, j);
  if (palette === "gold") return shade(222, 164, 58, 0.72 + 0.28 * noise);
  if (palette === "ember") return shade(239, 90, 64, 0.75 + 0.25 * noise);

  const headSpot = segment >= 1 && segment <= 2;
  const backPatch = Math.sin(segment * 0.7 + fishIndex * 3) > 0.7;
  if (headSpot || backPatch) return shade(239, 90, 64, 0.75 + 0.25 * noise);
  return shade(236, 232, 221, 0.5 + 0.45 * noise);
}

export interface KoiLayout {
  width: number;
  height: number;
  cell: number;
  pond: PondRect;
  fish: readonly Koi[];
}

export function createKoiRenderer(ctx: CanvasRenderingContext2D) {
  let layout: KoiLayout;
  let cols = 0;
  let rows = 0;
  let unit = 0;
  let segmentAt = new Int16Array(0);
  let ownerAt = new Int8Array(0);

  const rasterize = (seconds: number) => {
    segmentAt.fill(-1);
    const { cell, pond, fish } = layout;

    for (const [fishIndex, koi] of fish.entries()) {
      for (const blob of koiBlobs(koi, seconds, pond, unit)) {
        const i0 = Math.max(0, Math.floor((blob.x - blob.r) / cell));
        const i1 = Math.min(cols - 1, Math.ceil((blob.x + blob.r) / cell));
        const j0 = Math.max(0, Math.floor((blob.y - blob.r) / cell));
        const j1 = Math.min(rows - 1, Math.ceil((blob.y + blob.r) / cell));

        for (let j = j0; j <= j1; j++) {
          for (let i = i0; i <= i1; i++) {
            const dx = i * cell + cell / 2 - blob.x;
            const dy = j * cell + cell / 2 - blob.y;
            if (dx * dx + dy * dy > blob.r * blob.r) continue;
            segmentAt[j * cols + i] = blob.segment;
            ownerAt[j * cols + i] = fishIndex;
          }
        }
      }
    }
  };

  const paint = () => {
    const { cell, fish } = layout;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const segment = segmentAt[j * cols + i];
        if (segment < 0) continue;
        const owner = ownerAt[j * cols + i];
        ctx.fillStyle = cellColor(fish[owner].palette, i, j, segment, owner);
        ctx.fillRect(i * cell + CELL_GAP, j * cell + CELL_GAP, cell - CELL_GAP * 2, cell - CELL_GAP * 2);
      }
    }
  };

  return {
    resize(next: KoiLayout) {
      layout = next;
      cols = Math.ceil(next.width / next.cell);
      rows = Math.ceil(next.height / next.cell);
      unit = koiUnit(next.pond);
      segmentAt = new Int16Array(cols * rows);
      ownerAt = new Int8Array(cols * rows);
    },

    draw(seconds: number) {
      ctx.clearRect(0, 0, layout.width, layout.height);
      rasterize(seconds);
      paint();
    },
  };
}
