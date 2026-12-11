import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { getReports } from "@/lib/reports/load";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const abs = (path: string) => new URL(path, siteUrl).toString();
  const reports = await getReports();

  return [
    { url: siteUrl.toString(), changeFrequency: "monthly", priority: 1 },
    { url: abs("/reports"), lastModified: reports[0]?.date, changeFrequency: "weekly", priority: 0.8 },
    ...reports.map((r) => ({
      url: abs(`/reports/${r.slug}`),
      lastModified: r.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
