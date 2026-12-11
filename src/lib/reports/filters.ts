import type { ReportSummary } from "./schema";

export interface ReportFilters {
  query: string;
  category: string;
  tags: string[];
}

export const NO_FILTERS: ReportFilters = { query: "", category: "", tags: [] };

type SearchParams = Pick<URLSearchParams, "get" | "getAll">;

export function filtersFromParams(params: SearchParams): ReportFilters {
  return {
    query: (params.get("q") ?? "").slice(0, 80),
    category: (params.get("category") ?? "").slice(0, 40),
    tags: params.getAll("tag").slice(0, 8),
  };
}

export function filtersToQuery({ query, category, tags }: ReportFilters): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (category) params.set("category", category);
  for (const tag of tags) params.append("tag", tag);
  return params.toString();
}

export const hasFilters = (f: ReportFilters) => f.query !== "" || f.category !== "" || f.tags.length > 0;

export function matchReports(reports: readonly ReportSummary[], filters: ReportFilters): ReportSummary[] {
  const needle = filters.query.trim().toLowerCase();
  return reports.filter((r) => {
    if (filters.category && r.category !== filters.category) return false;
    if (!filters.tags.every((t) => r.tags.includes(t))) return false;
    if (!needle) return true;
    const haystack = [r.id, r.title, r.summary, r.category, ...r.tags, ...r.tools].join("\n").toLowerCase();
    return haystack.includes(needle);
  });
}

export function facets(reports: readonly ReportSummary[]) {
  const count = (values: string[]) =>
    [...values.reduce((m, v) => m.set(v, (m.get(v) ?? 0) + 1), new Map<string, number>())]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name]) => name);
  return {
    categories: count(reports.flatMap((r) => (r.category ? [r.category] : []))),
    tags: count(reports.flatMap((r) => r.tags)),
  };
}
