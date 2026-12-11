import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Nav } from "@/components/layout/nav";

export default function ReportsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="min-h-svh pt-28 pb-24 md:pt-36">{children}</main>
      <Footer />
    </>
  );
}
