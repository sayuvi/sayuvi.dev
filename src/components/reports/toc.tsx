"use client";

import { useMemo } from "react";
import { useActiveSection } from "@/hooks/use-active-section";
import type { TocEntry } from "@/lib/reports/markdown";
import { cn } from "@/lib/utils";

function Links({ items, active }: { items: TocEntry[]; active?: string }) {
  return (
    <ol className="space-y-1.5 border-l border-border">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            className={cn(
              "-ml-px block border-l py-0.5 text-[13px] leading-snug transition-colors",
              item.level === 3 ? "pl-7" : "pl-4",
              active === item.id
                ? "border-vermilion text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function MobileToc({ items }: { items: TocEntry[] }) {
  return (
    <details className="mb-10 rounded-lg border border-border bg-card/60 lg:hidden">
      <summary className="cursor-pointer px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
        Contents · {items.length}
      </summary>
      <nav aria-label="Contents" className="px-4 pb-4">
        <Links items={items} />
      </nav>
    </details>
  );
}

export function SidebarToc({ items }: { items: TocEntry[] }) {
  const ids = useMemo(() => items.map((i) => i.id), [items]);
  const active = useActiveSection(ids);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-28 hidden max-h-[calc(100svh-9rem)] overflow-y-auto lg:block"
    >
      <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        On this page
      </p>
      <Links items={items} active={active} />
    </nav>
  );
}
