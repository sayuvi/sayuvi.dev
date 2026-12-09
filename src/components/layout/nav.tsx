"use client";

import { cn } from "cn";
import Image from "next/image";
import { useRef } from "react";
import { profile } from "@/content/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Clock } from "../shared/clock";
import { Container } from "./container";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = ["top", ...LINKS.map((link) => link.id)];

export function Nav() {
  const active = useActiveSection(SECTION_IDS);
  const header = useRef<HTMLElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  return (
    <header ref={header} className="fixed inset-x-0 top-3 z-50 md:top-4">
      <Container className="grid items-center justify-items-center md:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="hidden items-center gap-2.5 justify-self-start text-sm font-medium md:flex">
          <Image
            src="/images/logo.jpg"
            alt="Profile"
            width={30}
            height={30}
            className="grid size-7.5 place-items-center rounded-md"
          />
          {profile.handle}
        </a>

        <nav
          aria-label="Primary"
          className="relative flex items-center gap-0.5 rounded-xl border border-border bg-background/70 p-1 backdrop-blur-md"
        >
          <span
            ref={pill}
            aria-hidden
            className="invisible absolute top-1 bottom-1 left-0 w-0 rounded-lg bg-foreground"
          />
          {LINKS.map(({ id, label }) => {
            const current = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "relative z-10 rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors md:px-3.5",
                  current ? "text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <Clock
          tz={profile.timezones[0].tz}
          label={profile.timezones[0].label}
          className="hidden justify-self-end text-right md:block"
        />
      </Container>
    </header>
  );
}
