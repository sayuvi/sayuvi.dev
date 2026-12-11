import type { ReactNode } from "react";
import { Reveal } from "@/components/effects/reveal";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

export const sectionGrid =
  "grid gap-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12 lg:grid-cols-[240px_minmax(0,1fr)]";

interface SectionAsideProps {
  label: string;
  kanji?: string;
  children?: ReactNode;
}

export function SectionAside({ label, kanji, children }: SectionAsideProps) {
  return (
    <div className="md:sticky md:top-28 md:self-start">
      <Reveal>
        {children ?? <div className="font-serif text-6xl leading-none md:text-7xl lg:text-8xl">{kanji}</div>}
        <div className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {label}
        </div>
      </Reveal>
    </div>
  );
}

interface SectionProps {
  id: string;
  label: string;
  kanji?: string;
  aside?: ReactNode;
  className?: string;
  background?: ReactNode;
  children: ReactNode;
}

export function Section({ id, label, kanji, aside, className, background, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative overflow-clip border-t border-border py-20 md:py-32", className)}
    >
      {background}
      <Container className="relative">
        <div className={sectionGrid}>
          <SectionAside label={label} kanji={kanji}>
            {aside}
          </SectionAside>
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </section>
  );
}
