import type { ReportSummary } from "./schema";

const isXmlSafe = (char: string) => {
  const code = char.charCodeAt(0);
  return code >= 0x20 || code === 0x09 || code === 0x0a || code === 0x0d;
};

const escapeXml = (value: string) =>
  [...value]
    .filter(isXmlSafe)
    .join("")
    .replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function buildFeed(reports: readonly ReportSummary[], origin: URL): string {
  const abs = (path: string) => new URL(path, origin).toString();
  const items = reports
    .map((r) =>
      [
        "    <item>",
        `      <title>${escapeXml(r.title)}</title>`,
        `      <link>${escapeXml(abs(`/reports/${r.slug}`))}</link>`,
        `      <guid isPermaLink="true">${escapeXml(abs(`/reports/${r.slug}`))}</guid>`,
        `      <pubDate>${new Date(`${r.date}T12:00:00Z`).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(r.summary)}</description>`,
        ...(r.category ? [`      <category>${escapeXml(r.category)}</category>`] : []),
        "    </item>",
      ].join("\n"),
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>sayuvi reports</title>
    <link>${escapeXml(abs("/reports"))}</link>
    <description>Reverse engineering and forensics write-ups.</description>
    <language>en</language>
    <atom:link href="${escapeXml(abs("/reports/feed.xml"))}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}
