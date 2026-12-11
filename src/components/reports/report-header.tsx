import Link from "next/link";
import { Difficulty } from "@/components/reports/difficulty";
import { Badge } from "@/components/ui/badge";
import type { ReportSummary } from "@/lib/reports/schema";

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono text-sm">{children}</dd>
    </div>
  );
}

export function ReportHeader({ report, minutes }: { report: ReportSummary; minutes: number }) {
  return (
    <header className="border-b border-border pb-10">
      <Link
        href="/reports"
        className="font-mono text-xs text-muted-foreground transition-colors hover:text-vermilion"
      >
        ← All reports
      </Link>

      <p className="mt-10 font-mono text-sm text-vermilion">{report.id}</p>
      <h1 className="mt-3 max-w-[22ch] text-4xl leading-[1.08] font-medium tracking-tight text-balance md:text-6xl">
        {report.title}
      </h1>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{report.summary}</p>

      <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
        <Fact label="Date">
          <time dateTime={report.date}>{report.date}</time>
        </Fact>
        <Fact label="Reading">{minutes} min</Fact>
        {report.category ? <Fact label="Category">{report.category}</Fact> : null}
        {report.difficulty ? (
          <Fact label="Difficulty">
            <Difficulty value={report.difficulty} />
          </Fact>
        ) : null}
      </dl>

      {report.tags.length > 0 || report.tools.length > 0 ? (
        <div className="mt-8 flex flex-col gap-3">
          {report.tags.length > 0 ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
              {report.tags.map((tag) => (
                <li key={tag}>
                  <Link href={`/reports?tag=${encodeURIComponent(tag)}`}>
                    <Badge>#{tag}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          {report.tools.length > 0 ? (
            <ul className="flex flex-wrap items-center gap-1.5" aria-label="Tools">
              <li className="mr-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Tools
              </li>
              {report.tools.map((tool) => (
                <li key={tool}>
                  <Badge variant="secondary">{tool}</Badge>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
