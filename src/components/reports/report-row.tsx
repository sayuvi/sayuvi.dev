import Link from "next/link";
import { Difficulty } from "@/components/reports/difficulty";
import type { ReportSummary } from "@/lib/reports/schema";

export function ReportRow({ report }: { report: ReportSummary }) {
  return (
    <li data-row className="border-b border-border">
      <Link
        href={`/reports/${report.slug}`}
        className="group grid gap-x-8 gap-y-2 py-6 outline-none focus-visible:bg-secondary/40 md:grid-cols-[8.5rem_minmax(0,1fr)_9rem] md:py-7"
      >
        <div className="flex items-baseline gap-3 font-mono text-xs text-muted-foreground md:flex-col md:gap-1.5">
          <span className="text-foreground/80">{report.id}</span>
          <time dateTime={report.date}>{report.date}</time>
        </div>

        <div className="min-w-0">
          <h3 className="text-xl font-medium tracking-tight transition-colors group-hover:text-vermilion group-focus-visible:text-vermilion md:text-2xl">
            {report.title}
          </h3>
          <p className="mt-2 line-clamp-2 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
            {report.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground md:flex-col md:items-start md:gap-1.5 md:text-right">
          {report.category ? <span className="uppercase tracking-wider">{report.category}</span> : null}
          <Difficulty value={report.difficulty} className="md:flex-row-reverse" />
        </div>
      </Link>
    </li>
  );
}
