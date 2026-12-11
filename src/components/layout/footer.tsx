import Link from "next/link";
import { Container } from "@/components/layout/container";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col gap-3 font-mono text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 {profile.handle}</span>
        <nav aria-label="Footer" className="flex gap-5">
          <Link href="/reports" className="transition-colors hover:text-vermilion">
            Reports
          </Link>
          <a href="/reports/feed.xml" className="transition-colors hover:text-vermilion">
            RSS
          </a>
        </nav>
        <span>Next.js · Tailwind · shadcn/ui · GSAP</span>
      </Container>
    </footer>
  );
}
