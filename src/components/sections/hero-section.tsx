"use client";

import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { useRef } from "react";
import { useGSAP } from "@/animations/core/register";
import { playHeroIntro } from "@/animations/intro/hero";
import { KoiField } from "@/components/effects/koi-field";
import { Float } from "@/components/effects/loops";
import { Container } from "@/components/layout/container";
import { Clock } from "@/components/shared/clock";
import { Icon } from "@/components/ui/icon";
import { profile } from "@/content/profile";

export function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const pondRef = useRef<HTMLDivElement>(null);
  useGSAP(() => root.current && playHeroIntro(root.current), { scope: root });

  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[640px] overflow-clip">
      <div className="cell-grid absolute inset-0" />
      <div className="bg-sun absolute inset-0" />
      <div className="halftone absolute inset-0 opacity-30" />
      <div data-intro="canvas" className="absolute inset-0">
        <KoiField pondRef={pondRef} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background via-background/60 to-transparent" />

      <Container className="pointer-events-none relative flex h-full flex-col pb-10 md:pb-14">
        <div
          ref={pondRef}
          aria-hidden
          className="relative left-1/2 mt-20 min-h-40 w-screen max-w-none flex-1 -translate-x-1/2 md:mt-24"
        />

        <p data-intro="kana" className="font-serif text-sm text-muted-foreground">
          {profile.kana}
        </p>

        <h1
          aria-label={profile.handle}
          className="flex pb-[0.2em] text-[clamp(4rem,21vw,15rem)] leading-[0.82] font-semibold tracking-tighter"
        >
          {profile.handle.split("").map((char, i) => (
            <span key={i} data-intro="char" aria-hidden>
              {char}
            </span>
          ))}
        </h1>

        <p data-intro="tagline" className="mt-2 max-w-lg text-base sm:text-lg md:mt-4">
          {profile.tagline}
        </p>

        <div
          data-intro="meta"
          className="pointer-events-auto mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-5 md:mt-10 md:grid-cols-4"
        >
          <div>
            <div className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">Focus</div>
            <div className="font-mono text-sm">{profile.focus}</div>
          </div>
          {profile.timezones.map(({ tz, label }) => (
            <Clock key={tz} tz={tz} label={label} />
          ))}
          <a
            href="#about"
            className="flex items-end gap-2 font-mono text-sm hover:text-vermilion md:justify-end"
          >
            Scroll
            <Float>
              <Icon icon={ArrowDown01Icon} className="size-4" />
            </Float>
          </a>
        </div>
      </Container>

      <p
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-6 hidden -translate-y-1/2 font-serif text-xs tracking-[0.5em] text-muted-foreground [writing-mode:vertical-rl] xl:block"
      >
        {profile.verticalText}
      </p>
    </section>
  );
}
