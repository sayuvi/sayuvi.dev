import { ScrollWords } from "@/components/effects/scroll-words";
import { Enso } from "@/components/graphics/enso";
import { Container } from "@/components/layout/container";
import { profile } from "@/content/profile";

export function StatementSection() {
  return (
    <section className="grain-paper relative overflow-clip bg-paper text-ink">
      <Enso className="pointer-events-none absolute left-1/2 top-1/2 w-[min(135vw,880px)] -translate-x-1/2 -translate-y-1/2 text-ink/[0.08]" />
      <Container className="relative flex max-w-xl flex-col gap-24 py-36 text-center md:gap-32 md:py-56">
        {profile.statements.map((text) => (
          <ScrollWords
            key={text}
            text={text}
            className="text-2xl font-medium leading-snug tracking-tight md:text-4xl"
          />
        ))}
      </Container>
    </section>
  );
}
