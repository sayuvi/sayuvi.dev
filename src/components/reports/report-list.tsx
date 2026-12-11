import { ReportRow } from "@/components/reports/report-row";
import type { ReportSummary } from "@/lib/reports/schema";

export function ReportList({ reports }: { reports: ReportSummary[] }) {
  return (
    <ul className="border-t border-border">
      {reports.map((report) => (
        <ReportRow key={report.id} report={report} />
      ))}
    </ul>
  );
}
