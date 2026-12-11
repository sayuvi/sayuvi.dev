import { Marquee } from "@/components/effects/marquee";
import { Reveal } from "@/components/effects/reveal";
import { Container } from "@/components/layout/container";
import { SectionAside, sectionGrid } from "@/components/layout/section";
import { Spotlight } from "@/components/shared/spotlight";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription } from "@/components/ui/card";
import { languages, toolGroups } from "@/content/stack";

export function StackSection() {
  return (
    <section id="stack" className="relative overflow-clip border-t border-border py-20 md:py-32">
      <div className="cell-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,transparent)]" />

      <Container className="relative">
        <div className={sectionGrid}>
          <SectionAside kanji="技" label="Stack" />
          <Reveal>
            <h2 className="max-w-xl text-2xl font-medium tracking-tight md:text-3xl">
              Languages I write, tools I trust.
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Building low-level systems and security utilities with C, C++ and Rust. Shipping web apps and
              scripts with TypeScript and Python.
            </p>
          </Reveal>
        </div>
      </Container>

      <div className="relative my-10 md:my-14">
        <Marquee items={languages} label="Languages" />
      </div>

      <Container className="relative">
        <div className={sectionGrid}>
          <div aria-hidden className="hidden md:block" />
          <div className="grid gap-3 sm:grid-cols-2">
            {toolGroups.map((group, i) => (
              <Reveal key={group.title} delay={(i % 2) * 0.08} y={18} className="h-full">
                <Spotlight className="h-full rounded-xl">
                  <Card className="h-full gap-4 bg-card/60 p-5">
                    <CardDescription className="font-mono text-[11px] uppercase tracking-wider">
                      {group.title}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <Badge key={item} className="px-3 py-1 text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
