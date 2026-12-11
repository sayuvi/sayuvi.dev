import Link from "next/link";
import { Section } from "@/components/layout/section";
import { ReportRow } from "@/components/reports/report-row";
import { getReports } from "@/lib/reports/load";
import { toSummary } from "@/lib/reports/schema";

const LATEST = 3;

export async function ReportsSection() {
  const reports = (await getReports()).slice(0, LATEST).map(toSummary);
  if (reports.length === 0) return null;

  return (
    <Section id="reports" kanji="報" label="Reports">
      <h2 className="text-3xl font-medium tracking-tight md:text-4xl">Latest reports</h2>
      <p className="mt-3 max-w-[52ch] text-muted-foreground">
        Reverse engineering and forensics write-ups: what was opened, what was found, how.
      </p>
      <ul className="mt-10 border-t border-border">
        {reports.map((report) => (
          <ReportRow key={report.id} report={report} />
        ))}
      </ul>
      <Link
        href="/reports"
        className="mt-8 inline-block font-mono text-sm transition-colors hover:text-vermilion"
      >
        All reports →
      </Link>
    </Section>
  );
}
