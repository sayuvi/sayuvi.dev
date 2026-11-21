import type { Metadata, Viewport } from "next";
import { Shippori_Mincho_B1, Zen_Kaku_Gothic_New } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const display = Shippori_Mincho_B1({
  weight: ["500", "700", "800"],
  display: "swap",
  preload: false,
  variable: "--font-mincho",
});

const body = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
  variable: "--font-zen",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.handle,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#0a0e1f",
  colorScheme: "dark",
};

const fxScript = `try{if(localStorage.getItem('fx')==='off')document.documentElement.dataset.fx='off'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${display.variable} ${body.variable}`} lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: fxScript }} />
      </head>
      <body className="min-h-svh bg-ink font-body text-[17px] leading-[1.65] text-paper/90 antialiased selection:bg-shu selection:text-paper">
        {children}
      </body>
    </html>
  );
}
