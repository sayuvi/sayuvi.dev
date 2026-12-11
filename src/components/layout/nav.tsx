"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { useGSAP } from "@/animations/core/register";
import { playNavIntro } from "@/animations/intro/nav";
import { trackActiveLink } from "@/animations/nav-indicator";
import { Container } from "@/components/layout/container";
import { Clock } from "@/components/shared/clock";
import { profile } from "@/content/profile";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

type NavItem =
  | { kind: "section"; id: string; label: string }
  | { kind: "route"; id: string; label: string; href: string; kanji: string };

const ITEMS: readonly NavItem[] = [
  { kind: "section", id: "about", label: "About" },
  { kind: "section", id: "projects", label: "Projects" },
  { kind: "route", id: "reports", label: "Reports", href: "/reports", kanji: "報" },
  { kind: "section", id: "stack", label: "Stack" },
  { kind: "section", id: "contact", label: "Contact" },
];

const SECTION_IDS = ["top", ...ITEMS.map((i) => i.id)];

const LOGO_CLASS =
  "hidden items-center gap-2.5 justify-self-start rounded-xl border border-border bg-background/70 py-1 pr-3.5 pl-1 text-sm font-medium backdrop-blur-md md:flex";

const LINK_CLASS =
  "relative z-10 rounded-lg px-2 py-1.5 font-mono text-xs transition-colors sm:px-2.5 md:px-3.5";

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const onReports = pathname.startsWith("/reports");
  const active = useActiveSection(SECTION_IDS);
  const header = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (header.current) playNavIntro(header.current);
    },
    { scope: header },
  );

  useGSAP(
    () => {
      if (header.current && pill.current) return trackActiveLink(header.current, pill.current);
    },
    { scope: header, dependencies: [active, pathname] },
  );

  const logo = (
    <>
      <Image
        src="/images/logo.jpg"
        alt="sayuvi logo"
        width={28}
        height={28}
        className="grid size-7 place-items-center rounded-md"
      />
      {profile.handle}
    </>
  );

  return (
    <header ref={header} data-intro="nav" className="fixed inset-x-0 top-3 z-50 md:top-4">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-3 -z-10 h-18 backdrop-blur-md mask-[linear-gradient(to_bottom,black_40%,transparent)] md:-top-4 md:h-24"
      />
      <Container className="grid items-center justify-items-center md:grid-cols-[1fr_auto_1fr]">
        {onHome ? (
          <a href="#top" className={LOGO_CLASS}>
            {logo}
          </a>
        ) : (
          <Link href="/" className={LOGO_CLASS}>
            {logo}
          </Link>
        )}

        <nav
          aria-label="Primary"
          className="relative flex items-center gap-0.5 rounded-xl border border-border bg-background/70 p-1 backdrop-blur-md"
        >
          <span
            ref={pill}
            aria-hidden
            className="invisible absolute top-1 bottom-1 left-0 w-0 rounded-lg bg-foreground"
          />
          {ITEMS.map((item) => {
            if (item.kind === "route") {
              const current = onReports ? "page" : onHome && active === item.id ? "true" : undefined;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={current}
                  className={cn(
                    LINK_CLASS,
                    current ? "text-background" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span aria-hidden className="mr-1 font-serif">
                    {item.kanji}
                  </span>
                  {item.label}
                </Link>
              );
            }
            const current = onHome && active === item.id;
            const className = cn(
              LINK_CLASS,
              current ? "text-background" : "text-muted-foreground hover:text-foreground",
            );
            return onHome ? (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={current ? "true" : undefined}
                className={className}
              >
                {item.label}
              </a>
            ) : (
              <Link key={item.id} href={`/#${item.id}`} className={className}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Clock
          tz={profile.timezones[0].tz}
          label={profile.timezones[0].label}
          className="hidden justify-self-end rounded-xl border border-border bg-background/70 px-3.5 py-1.5 text-right backdrop-blur-md md:block"
        />
      </Container>
    </header>
  );
}
