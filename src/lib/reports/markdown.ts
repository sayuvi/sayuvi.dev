import fs from "node:fs/promises";
import path from "node:path";
import type { Code, Heading as HeadingNode, Image, Root, RootContent } from "mdast";
import { toString as plainText } from "mdast-util-to-string";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { type HighlightedLines, highlight } from "./highlight";
import { imageSize, type Size } from "./image-size";
import { ReportError } from "./schema";

export interface TocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface CompiledReport {
  tree: Root;
  toc: TocEntry[];
  minutes: number;
  headings: Map<HeadingNode, { id: string; level: 2 | 3 | 4 | 5 }>;
  code: Map<Code, HighlightedLines>;
  images: Map<Image, Size>;
  droppedHtml: number;
}

const WORDS_PER_MINUTE = 210;
const CODE_LINES_PER_MINUTE = 25;
const SECONDS_PER_IMAGE = 10;
const LOCAL_IMAGE = /^\/reports\/[a-z0-9]+(?:-[a-z0-9]+)*\/[\w.-]+\.(?:png|jpe?g)$/i;
const PUBLIC_DIR = path.join(process.cwd(), "public");

const parser = unified().use(remarkParse).use(remarkGfm);

function walk(node: RootContent | Root, visit: (node: RootContent) => void) {
  if ("children" in node) {
    for (const child of node.children as RootContent[]) {
      visit(child);
      walk(child, visit);
    }
  }
}

export function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "section";
}

export async function compileReport(source: string, file = "report"): Promise<CompiledReport> {
  const tree = parser.parse(source) as Root;
  const nodes: RootContent[] = [];
  walk(tree, (n) => nodes.push(n));

  const hasH1 = nodes.some((n) => n.type === "heading" && n.depth === 1);
  const headings: CompiledReport["headings"] = new Map();
  const toc: TocEntry[] = [];
  const used = new Map<string, number>();
  const code: CompiledReport["code"] = new Map();
  const images: CompiledReport["images"] = new Map();
  const problems: string[] = [];
  let droppedHtml = 0;

  let proseWords = 0;
  let codeLines = 0;

  for (const node of nodes) {
    switch (node.type) {
      case "heading": {
        const level = Math.min(Math.max(node.depth + (hasH1 ? 1 : 0), 2), 5) as 2 | 3 | 4 | 5;
        const text = plainText(node);
        const base = slugify(text);
        const n = used.get(base) ?? 0;
        used.set(base, n + 1);
        const id = n === 0 ? base : `${base}-${n + 1}`;
        headings.set(node, { id, level });
        if (level <= 3) toc.push({ id, text, level: level as 2 | 3 });
        proseWords += text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
        break;
      }
      case "paragraph":
        proseWords += plainText(node).match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
        break;
      case "html":
        droppedHtml += 1;
        break;
      case "code":
        codeLines += node.value.split("\n").length;
        break;
      case "image":
        if (!LOCAL_IMAGE.test(node.url))
          problems.push(`${file}: image must be a local /reports/<slug>/NN.png|jpg, got ${node.url}`);
        break;
    }
  }

  await Promise.all([
    ...nodes
      .filter((n): n is Code => n.type === "code")
      .map(async (n) => void code.set(n, await highlight(n.value, n.lang))),
    ...nodes
      .filter((n): n is Image => n.type === "image" && LOCAL_IMAGE.test(n.url))
      .map(async (n) => {
        const file_ = path.join(PUBLIC_DIR, n.url);
        if (!file_.startsWith(PUBLIC_DIR + path.sep))
          return void problems.push(`${file}: bad image path ${n.url}`);
        const bytes = await fs.readFile(/* turbopackIgnore: true */ file_).catch(() => null);
        const size = bytes && imageSize(bytes);
        if (!size) problems.push(`${file}: image missing or unreadable: ${n.url}`);
        else images.set(n, size);
      }),
  ]);

  if (problems.length > 0) throw new ReportError(problems);

  const imageCount = nodes.filter((n) => n.type === "image").length;
  const minutes = Math.max(
    1,
    Math.round(
      proseWords / WORDS_PER_MINUTE +
        codeLines / CODE_LINES_PER_MINUTE +
        (imageCount * SECONDS_PER_IMAGE) / 60,
    ),
  );

  return { tree, toc, minutes, headings, code, images, droppedHtml };
}
