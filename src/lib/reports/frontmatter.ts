import { parse } from "yaml";
import { type ReportMeta, reportMetaSchema } from "./schema";

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

export type ParsedNote = { meta: ReportMeta; body: string };

export function parseNote(file: string, source: string): { note: ParsedNote } | { problems: string[] } {
  const match = FRONTMATTER.exec(source.replace(/^﻿/, ""));
  if (!match) return { problems: [`${file}: missing frontmatter block`] };

  let data: unknown;
  try {
    data = parse(match[1] ?? "", { maxAliasCount: 0, uniqueKeys: true });
  } catch (error) {
    return {
      problems: [`${file}: frontmatter is not valid YAML (${(error as Error).message.split("\n")[0]})`],
    };
  }

  const result = reportMetaSchema.safeParse(data);
  if (!result.success) {
    return {
      problems: result.error.issues.map((i) => `${file}: ${i.path.join(".") || "frontmatter"}: ${i.message}`),
    };
  }
  return { note: { meta: result.data, body: match[2] ?? "" } };
}
