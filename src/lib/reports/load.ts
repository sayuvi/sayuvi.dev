import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import { parseNote } from "./frontmatter";
import { type Report, ReportError } from "./schema";

export const REPORTS_DIR = path.join(process.cwd(), "content", "reports");

export async function readReports(dir: string = REPORTS_DIR): Promise<Report[]> {
  const entries = await fs.readdir(/* turbopackIgnore: true */ dir).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return [] as string[];
    throw error;
  });

  const problems: string[] = [];
  const reports: Report[] = [];

  for (const file of entries.filter((f) => f.endsWith(".md")).sort()) {
    const parsed = parseNote(
      file,
      await fs.readFile(path.join(/* turbopackIgnore: true */ dir, file), "utf8"),
    );
    if ("problems" in parsed) {
      problems.push(...parsed.problems);
      continue;
    }
    const { meta, body } = parsed.note;
    if (file !== `${meta.slug}.md`) problems.push(`${file}: file name must equal slug (${meta.slug}.md)`);
    reports.push({ ...meta, body });
  }

  for (const key of ["id", "slug"] as const) {
    const seen = new Set<string>();
    for (const report of reports) {
      if (seen.has(report[key])) problems.push(`duplicate ${key}: ${report[key]}`);
      seen.add(report[key]);
    }
  }

  if (problems.length > 0) throw new ReportError(problems);
  return reports.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}

export async function getReports(): Promise<Report[]> {
  "use cache";
  cacheLife("max");
  cacheTag("reports");
  return readReports();
}

export async function getReport(slug: string): Promise<Report | undefined> {
  return (await getReports()).find((r) => r.slug === slug);
}

export function neighbours<T extends { slug: string }>(sorted: readonly T[], slug: string) {
  const i = sorted.findIndex((r) => r.slug === slug);
  return { newer: i > 0 ? sorted[i - 1] : undefined, older: i >= 0 ? sorted[i + 1] : undefined };
}
