import { z } from "zod";

export const REPORT_ID = /^SYV-\d{4}-\d{3,}$/;
export const REPORT_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const isRealDate = (value: string) => {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

const text = z.string().trim().min(1);
const labels = z.array(text).max(24).default([]);

export const reportMetaSchema = z.object({
  id: z.string().regex(REPORT_ID, "must look like SYV-2026-001"),
  title: text.max(160),
  slug: z.string().regex(REPORT_SLUG, "lowercase letters, digits and single dashes only"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "must be YYYY-MM-DD")
    .refine(isRealDate, "not a real calendar date"),
  summary: text.max(400),
  category: text.max(40).optional(),
  difficulty: text.max(24).optional(),
  tags: labels,
  tools: labels,
});

export type ReportMeta = z.infer<typeof reportMetaSchema>;
export type Report = ReportMeta & { body: string };
export type ReportSummary = ReportMeta;

export class ReportError extends Error {
  constructor(problems: readonly string[]) {
    super(`Invalid reports:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
    this.name = "ReportError";
  }
}

export function toSummary({ body: _body, ...meta }: Report): ReportSummary {
  return meta;
}
