import Link from "next/link";
import type { ReportSummary } from "@/lib/reports/schema";

function Item({ report, label, align }: { report: ReportSummary; label: string; align: "left" | "right" }) {
  return (
    <Link
      href={`/reports/${report.slug}`}
      className={`group block rounded-lg border border-border p-5 outline-none transition-colors hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring/60 ${align === "right" ? "sm:text-right" : ""}`}
    >
      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
      <span className="mt-2 block font-mono text-xs text-muted-foreground">{report.id}</span>
      <span className="mt-1 block text-lg font-medium leading-snug tracking-tight transition-colors group-hover:text-vermilion">
        {report.title}
      </span>
    </Link>
  );
}

export function ReportPager({ older, newer }: { older?: ReportSummary; newer?: ReportSummary }) {
  if (!older && !newer) return null;
  return (
    <nav aria-label="More reports" className="mt-20 grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
      {older ? <Item report={older} label="← Previous" align="left" /> : <span />}
      {newer ? <Item report={newer} label="Next →" align="right" /> : null}
    </nav>
  );
}
