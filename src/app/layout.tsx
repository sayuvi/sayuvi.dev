import type { Metadata } from "next";
import { JetBrains_Mono, Onest, Shippori_Mincho } from "next/font/google";
import type { ReactNode } from "react";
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
  title: {
    template: "%s | sayuvi!",
    default: "sayuvi! - Software Engineer",
  },
  description:
    "sayuvi! - software engineer from Ukraine. Breaks binaries, pokes at kernels <3. Builds quiet, fast software in C/C++, Rust, TypeScript and Python.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      className={`${onest.variable} ${jetbrainsMono.variable} ${shipporiMincho.variable}`}
      lang="en"
    >
      <body>{children}</body>
    </html>
  );
}
