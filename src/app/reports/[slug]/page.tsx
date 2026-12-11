import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { ReportBody } from "@/components/reports/report-body";
import { ReportHeader } from "@/components/reports/report-header";
import { ReportPager } from "@/components/reports/report-pager";
import { MobileToc, SidebarToc } from "@/components/reports/toc";
import { getReport, getReports, neighbours } from "@/lib/reports/load";
import { compileReport } from "@/lib/reports/markdown";
import { toSummary } from "@/lib/reports/schema";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = (await getReports()).map((r) => ({ slug: r.slug }));
  return slugs.length > 0 ? slugs : [{ slug: "none" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const report = await getReport((await params).slug);
  if (!report) return {};
  const url = `/reports/${report.slug}`;
  return {
    title: report.title,
    description: report.summary,
    alternates: { canonical: url },
    keywords: [...report.tags, ...report.tools],
    openGraph: {
      type: "article",
      url,
      title: report.title,
      description: report.summary,
      publishedTime: report.date,
      tags: report.tags,
    },
    twitter: { card: "summary_large_image", title: report.title, description: report.summary },
  };
}

export default async function ReportPage({ params }: Props) {
  const { slug } = await params;
  const report = await getReport(slug);
  if (!report) notFound();
  return <ReportView slug={slug} />;
}

async function ReportView({ slug }: { slug: string }) {
  "use cache";
  cacheLife("max");
  cacheTag("reports");

  const all = await getReports();
  const report = all.find((r) => r.slug === slug);
  if (!report) notFound();

  const compiled = await compileReport(report.body, `${report.slug}.md`);
  const { older, newer } = neighbours(all, slug);
  const hasToc = compiled.toc.length >= 2;

  return (
    <Container>
      <ReportHeader report={toSummary(report)} minutes={compiled.minutes} />
      <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)] lg:gap-20">
        <article className="min-w-0">
          {hasToc ? <MobileToc items={compiled.toc} /> : null}
          <ReportBody compiled={compiled} />
          <ReportPager older={older && toSummary(older)} newer={newer && toSummary(newer)} />
        </article>
        {hasToc ? (
          <aside className="hidden lg:block">
            <SidebarToc items={compiled.toc} />
          </aside>
        ) : null}
      </div>
    </Container>
  );
}
