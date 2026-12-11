import fs from "node:fs/promises";
import path from "node:path";

const FONT_DIR = "node_modules/@fontsource";

const read = (pkg: string, file: string) =>
  fs.readFile(path.join(process.cwd(), FONT_DIR, pkg, "files", file));

export async function loadOgFonts() {
  const [onestLatin, onestCyrillic, mono] = await Promise.all([
    read("onest", "onest-latin-600-normal.woff"),
    read("onest", "onest-cyrillic-600-normal.woff"),
    read("jetbrains-mono", "jetbrains-mono-latin-500-normal.woff"),
  ]);

  return [
    { name: "Onest", data: onestLatin, weight: 600 as const, style: "normal" as const },
    { name: "Onest", data: onestCyrillic, weight: 600 as const, style: "normal" as const },
    { name: "JetBrains", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}
