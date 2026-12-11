import { describe, expect, test } from "bun:test";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { Blockquote, Root } from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { parseCallout } from "./callouts";
import { buildFeed } from "./feed";
import { facets, filtersFromParams, filtersToQuery, matchReports } from "./filters";
import { parseNote } from "./frontmatter";
import { highlight } from "./highlight";
import { imageSize } from "./image-size";
import { readReports } from "./load";
import { compileReport, slugify } from "./markdown";
import { ReportError, type ReportSummary } from "./schema";

const FRONT = `---
id: "SYV-2026-001"
title: "Unpacking a packer"
slug: "unpacking-a-packer"
date: "2026-12-01"
summary: "How a small packer hides its payload."
category: "Malware"
difficulty: "hard"
tags: ["packer", "x64"]
tools: ["Ghidra"]
---
`;

const quote = (md: string) => {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(md) as Root;
  return tree.children[0] as Blockquote;
};

describe("frontmatter", () => {
  test("accepts a valid note and defaults list fields", () => {
    const r = parseNote("a.md", `${FRONT.replace(/tags:.*\n|tools:.*\n/g, "")}body`);
    expect("note" in r && r.note.meta.tags).toEqual([]);
    expect("note" in r && r.note.body).toBe("body");
  });

  test("reports every problem with the file name", () => {
    const r = parseNote("bad.md", "---\nid: 7\ntitle: ''\nslug: Bad Slug\ndate: 2026-13-40\n---\n");
    expect("problems" in r && r.problems.join("\n")).toMatch(/bad\.md: id/);
    expect("problems" in r && r.problems.join("\n")).toMatch(/date/);
  });

  test("rejects YAML aliases and missing frontmatter", () => {
    expect("problems" in parseNote("a.md", "---\na: &x 1\nb: *x\n---\n")).toBe(true);
    expect("problems" in parseNote("a.md", "no frontmatter")).toBe(true);
  });
});

describe("loader", () => {
  test("sorts, and fails once with all problems", async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "reports-"));
    await fs.writeFile(path.join(dir, "unpacking-a-packer.md"), `${FRONT}hello`);
    await fs.writeFile(path.join(dir, "wrong-name.md"), FRONT.replace("SYV-2026-001", "SYV-2026-002"));
    const error = await readReports(dir).catch((e) => e);
    expect(error).toBeInstanceOf(ReportError);
    expect(error.message).toContain("file name must equal slug");

    await fs.rm(path.join(dir, "wrong-name.md"));
    expect((await readReports(dir)).map((r) => r.id)).toEqual(["SYV-2026-001"]);
    expect(await readReports(path.join(dir, "missing"))).toEqual([]);
  });
});

describe("callouts", () => {
  test("kind, fold, title and same-paragraph body", () => {
    const c = parseCallout(quote("> [!failure]- Dead end\n> The hook never fired.\n\n> more"));
    expect(c?.kind).toBe("failure");
    expect(c?.fold).toBe("closed");
    expect(c?.title.map((n) => (n.type === "text" ? n.value : ""))).toEqual(["Dead end"]);
    expect(c?.body.length).toBe(1);
  });

  test("custom kind without title, and plain quotes", () => {
    expect(parseCallout(quote("> [!ioc]\n> 10.0.0.1"))?.title).toHaveLength(0);
    expect(parseCallout(quote("> just a quote"))).toBeNull();
  });
});

describe("markdown", () => {
  test("headings, toc, reading time, dropped html", async () => {
    const md = "## One\n\ntext\n\n### Two\n\n## One\n\n<div>raw</div>\n\n```c\nint x;\n```\n";
    const c = await compileReport(md);
    expect(c.toc.map((t) => t.id)).toEqual(["one", "two", "one-2"]);
    expect(c.droppedHtml).toBe(1);
    expect(c.minutes).toBe(1);
    expect([...c.code.values()][0]?.[0]?.some((t) => t.color)).toBe(true);
  });

  test("h1 shifts every level down", async () => {
    const c = await compileReport("# A\n\n## B\n");
    expect(c.toc.map((t) => t.level)).toEqual([2, 3]);
  });

  test("remote and missing images fail the build", async () => {
    await expect(compileReport("![](https://example.com/a.png)")).rejects.toBeInstanceOf(ReportError);
    await expect(compileReport("![](/reports/none/01.png)")).rejects.toBeInstanceOf(ReportError);
  });

  test("slugify keeps unicode letters", () => {
    expect(slugify("Разбор: stage 2!")).toBe("разбор-stage-2");
  });
});

describe("highlight", () => {
  test.each(["c", "asm", "python", "x86", "ps1", "unknown-lang"])(
    "%s tokenises without throwing",
    async (lang) => {
      const lines = await highlight("mov eax, 1\nint main(void) { return 0; }", lang);
      expect(lines.length).toBe(2);
    },
  );
});

describe("image size", () => {
  test("png", () => {
    const png = new Uint8Array(32);
    png.set([0x89, 0x50, 0x4e, 0x47], 0);
    new DataView(png.buffer).setUint32(16, 640);
    new DataView(png.buffer).setUint32(20, 480);
    expect(imageSize(png)).toEqual({ width: 640, height: 480 });
  });
  test("garbage", () => expect(imageSize(new Uint8Array([1, 2, 3, 4, 5]))).toBeNull());
});

const make = (over: Partial<ReportSummary>): ReportSummary => ({
  id: "SYV-2026-001",
  title: "T",
  slug: "t",
  date: "2026-01-01",
  summary: "S",
  tags: [],
  tools: [],
  ...over,
});

describe("filters", () => {
  const list = [
    make({
      id: "SYV-2026-001",
      title: "Packer",
      category: "Malware",
      tags: ["x64", "packer"],
      tools: ["Ghidra"],
    }),
    make({ id: "SYV-2026-002", title: "Crackme", category: "CTF", tags: ["x64"] }),
  ];
  test("search, category and tags combine", () => {
    expect(matchReports(list, { query: "ghidra", category: "", tags: [] })).toHaveLength(1);
    expect(matchReports(list, { query: "", category: "CTF", tags: [] })).toHaveLength(1);
    expect(matchReports(list, { query: "", category: "", tags: ["x64", "packer"] })).toHaveLength(1);
    expect(matchReports(list, { query: "zzz", category: "", tags: [] })).toHaveLength(0);
  });
  test("facets sort by use", () => expect(facets(list).tags).toEqual(["x64", "packer"]));
  test("url round trip", () => {
    const f = { query: "a b", category: "CTF", tags: ["x64", "pe"] };
    expect(filtersFromParams(new URLSearchParams(filtersToQuery({ ...f, tags: [] })))).toEqual({
      ...f,
      tags: [],
    });
    expect(filtersToQuery(f)).toBe("q=a+b&category=CTF&tag=x64&tag=pe");
  });
});

describe("feed", () => {
  test("escapes markup", () => {
    const xml = buildFeed([make({ title: 'A <b> & "c"', summary: "x]]>y" })], new URL("https://sayuvi.dev"));
    expect(xml).not.toContain("<b>");
    expect(xml).toContain("https://sayuvi.dev/reports/t");
    expect(xml).toContain("A &#60;b&#62; &#38; &#34;c&#34;");
  });
});
