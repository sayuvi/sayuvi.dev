import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest, Shippori_Mincho } from "next/font/google";
import type { ReactNode } from "react";
import { site, siteUrl } from "@/config/site";
import "./globals.css";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

const shipporiMincho = Shippori_Mincho({
  weight: ["400", "700"],
  preload: false,
  variable: "--font-shippori-mincho",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { title: site.name, description: site.description, type: "website", siteName: site.name },
  alternates: { types: { "application/rss+xml": "/reports/feed.xml" } },
  twitter: { card: "summary", title: site.name, description: site.description },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${onest.variable} ${jetbrainsMono.variable} ${shipporiMincho.variable}`}>
      <body>{children}</body>
    </html>
  );
}
