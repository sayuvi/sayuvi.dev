import type { Project, ProjectKind } from "./types";

export const projects: readonly Project[] = [
  {
    id: "sayuvi",
    name: "sayuvi",
    kanji: "私",
    year: "2026",
    kind: "Web",
    status: "Live",
    summary: "This site. Next.js, Tailwind and shadcn/ui, with a pixel koi pond and gsap animations.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    href: "https://sayuvi.dev",
  },
];

export const projectKinds: readonly ("All" | ProjectKind)[] = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.kind))),
];
