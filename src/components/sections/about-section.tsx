import { Reveal } from "@/components/effects/reveal";
import { ScrollWords } from "@/components/effects/scroll-words";
import { Seigaiha } from "@/components/graphics/seigaiha";
import { Section } from "@/components/layout/section";
import { Spotlight } from "@/components/shared/spotlight";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { profile } from "@/content/profile";

function Seal() {
  return (
    <div className="group grid aspect-square w-32 place-items-center rounded-xl border border-border bg-card md:w-full">
      <div className="grid size-16 -rotate-3 place-items-center rounded-md bg-vermilion font-serif text-3xl leading-[1.05] text-white transition-transform duration-500 group-hover:rotate-3 group-hover:scale-110 md:size-24 md:text-4xl">
        さゆ
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <Section
      id="about"
      label="About"
      aside={<Seal />}
      className="py-24 md:py-40"
      background={
        <>
          <Seigaiha />
          <div className="bg-aurora pointer-events-none absolute inset-0" />
        </>
      }
    >
      <ScrollWords
        text={profile.lead}
        className="text-3xl font-medium leading-[1.15] tracking-tight md:text-5xl"
      />

      <div className="mt-12 grid gap-3 sm:grid-cols-3">
        {profile.facts.map((fact, i) => (
          <Reveal key={fact.label} delay={i * 0.08} y={18} className="h-full">
            <Spotlight className="h-full rounded-xl">
              <Card className="h-full gap-3 p-5">
                <CardDescription className="font-mono text-[11px] uppercase tracking-wider">
                  {fact.label}
                </CardDescription>
                <CardTitle className="leading-snug">{fact.value}</CardTitle>
              </Card>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
