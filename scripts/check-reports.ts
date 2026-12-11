import { readReports } from "../src/lib/reports/load";
import { compileReport } from "../src/lib/reports/markdown";
import { ReportError } from "../src/lib/reports/schema";

try {
  const reports = await readReports();
  for (const report of reports) {
    const compiled = await compileReport(report.body, `${report.slug}.md`);
    if (compiled.droppedHtml > 0) {
      console.warn(
        `warning: ${report.slug}.md has ${compiled.droppedHtml} raw HTML block(s); they are not rendered`,
      );
    }
  }
  console.log(`reports: ${reports.length} valid`);
} catch (error) {
  console.error(error instanceof ReportError ? error.message : error);
  process.exit(1);
}
