"use client";

import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@/animations/core/register";
import { enterRows } from "@/animations/projects";
import { ReportRow } from "@/components/reports/report-row";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  facets,
  filtersFromParams,
  filtersToQuery,
  hasFilters,
  matchReports,
  NO_FILTERS,
  type ReportFilters,
} from "@/lib/reports/filters";
import type { ReportSummary } from "@/lib/reports/schema";
import { cn } from "@/lib/utils";

const ALL = "all";

interface Props {
  reports: ReportSummary[];
}

export function ReportArchive({ reports }: Props) {
  const params = useSearchParams();
  const [filters, setFilters] = useState<ReportFilters>(() => filtersFromParams(params));
  const { categories, tags } = useMemo(() => facets(reports), [reports]);
  const visible = useMemo(() => matchReports(reports, filters), [reports, filters]);
  const root = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);
  const resultKey = visible.map((r) => r.id).join();

  useEffect(() => {
    const query = filtersToQuery(filters);
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }, [filters]);

  useGSAP(
    () => {
      if (firstRun.current) {
        firstRun.current = false;
        return;
      }
      if (root.current) enterRows(root.current);
    },
    { scope: root, dependencies: [resultKey] },
  );

  const set = (patch: Partial<ReportFilters>) => setFilters((f) => ({ ...f, ...patch }));
  const toggleTag = (tag: string) =>
    set({
      tags: filters.tags.includes(tag) ? filters.tags.filter((t) => t !== tag) : [...filters.tags, tag],
    });

  return (
    <div ref={root}>
      <div className="flex flex-col gap-5">
        <Input
          type="search"
          value={filters.query}
          onChange={(e) => set({ query: e.target.value })}
          placeholder="Search title, id, tag, tool"
          aria-label="Search reports"
          maxLength={80}
          className="md:max-w-md"
        />

        {categories.length > 1 ? (
          <Tabs value={filters.category || ALL} onValueChange={(v) => set({ category: v === ALL ? "" : v })}>
            <TabsList className="no-scrollbar max-w-full overflow-x-auto" aria-label="Category">
              <TabsTrigger value={ALL}>All</TabsTrigger>
              {categories.map((c) => (
                <TabsTrigger key={c} value={c}>
                  {c}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        ) : null}

        {tags.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
            {tags.map((tag) => {
              const on = filters.tags.includes(tag);
              return (
                <li key={tag}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleTag(tag)}
                    className={cn(
                      "rounded-md border px-2 py-0.5 font-mono text-[11px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60",
                      on
                        ? "border-vermilion bg-vermilion/10 text-vermilion"
                        : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                    )}
                  >
                    #{tag}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>

      <div className="mt-8 flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span aria-live="polite">
          {visible.length} of {reports.length}
        </span>
        {hasFilters(filters) ? (
          <Button variant="ghost" size="sm" onClick={() => setFilters(NO_FILTERS)}>
            <Icon icon={Cancel01Icon} /> Clear
          </Button>
        ) : null}
      </div>

      {visible.length > 0 ? (
        <ul className="mt-3 border-t border-border">
          {visible.map((report) => (
            <ReportRow key={report.id} report={report} />
          ))}
        </ul>
      ) : (
        <div className="mt-3 border-y border-border py-14">
          <p className="font-medium">No report matches these filters.</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => setFilters(NO_FILTERS)}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
