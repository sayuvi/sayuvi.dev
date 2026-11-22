import type { Metadata } from "next";
import { Geist_Mono, Shantell_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";

const shantellSans = Shantell_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | sayuvi!",
    default: "sayuvi! - Software Engineer",
  },
  description:
    "sayuvi! - software engineer from Ukraine. Builds backends, breaks binaries, pokes at kernels <3", // TODO: add more description
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      className={cn(
        "h-full",
        "antialiased",
        shantellSans.variable,
        geistMono.variable,
        "font-sans",
      )}
      lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
