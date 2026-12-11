import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { SectionAside, sectionGrid } from "@/components/layout/section";
import { EmptyArchive } from "@/components/reports/empty-archive";
import { ReportArchive } from "@/components/reports/report-archive";
import { ReportList } from "@/components/reports/report-list";
import { getReports } from "@/lib/reports/load";
import { toSummary } from "@/lib/reports/schema";

export const metadata: Metadata = {
  title: "Reports",
  description: "Reverse engineering and forensics write-ups by sayuvi!",
  alternates: { canonical: "/reports" },
  openGraph: {
    title: "Reports",
    description: "Reverse engineering and forensics write-ups.",
    url: "/reports",
  },
};

export default async function ReportsPage() {
  const reports = (await getReports()).map(toSummary);

  return (
    <Container>
      <div className={sectionGrid}>
        <SectionAside label="Reports" kanji="報" />
        <div className="min-w-0">
          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">Reports</h1>
          <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">
            Reverse engineering and forensics write-ups. Each one has an id, a date and everything needed to
            follow the work.
          </p>
          <div className="mt-12">
            {reports.length === 0 ? (
              <EmptyArchive />
            ) : (
              <Suspense fallback={<ReportList reports={reports} />}>
                <ReportArchive reports={reports} />
              </Suspense>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
