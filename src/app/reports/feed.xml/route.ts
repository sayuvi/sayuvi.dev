import { siteUrl } from "@/config/site";
import { buildFeed } from "@/lib/reports/feed";
import { getReports } from "@/lib/reports/load";
import { toSummary } from "@/lib/reports/schema";

export async function GET() {
  const reports = (await getReports()).map(toSummary);
  return new Response(buildFeed(reports, siteUrl), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=600",
    },
  });
}
