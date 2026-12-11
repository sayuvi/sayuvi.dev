import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og-fonts";
import { getReport } from "@/lib/reports/load";

export const alt = "sayuvi report";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const report = await getReport((await params).slug);
  const fonts = await loadOgFonts();

  const title = report?.title ?? "Report";
  const meta = [report?.category, report?.difficulty, report?.date].filter(Boolean).join("  ·  ");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0b0a09",
        color: "#ece8dd",
        borderLeft: "10px solid #ef5a40",
        fontFamily: "Onest",
      }}
    >
      <div
        style={{ display: "flex", justifyContent: "space-between", fontFamily: "JetBrains", fontSize: 28 }}
      >
        <span style={{ color: "#ef5a40" }}>{report?.id ?? ""}</span>
        <span style={{ color: "#8a8474" }}>sayuvi / reports</span>
      </div>
      <div
        style={{
          fontSize: title.length > 60 ? 56 : 72,
          lineHeight: 1.1,
          letterSpacing: -2,
          maxWidth: 1000,
          display: "flex",
        }}
      >
        {title}
      </div>
      <div style={{ fontFamily: "JetBrains", fontSize: 26, color: "#8a8474", display: "flex" }}>{meta}</div>
    </div>,
    { ...size, fonts },
  );
}
