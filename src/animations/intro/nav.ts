import { gsap } from "../core/register";
import { DURATION, EASE } from "../core/tokens";
import { releaseFromCssFallback } from "./css-fallback";

const DELAY = 0.6;

export function playNavIntro(bar: HTMLElement): void {
  if (releaseFromCssFallback([bar])) return;

  gsap.fromTo(
    bar,
    { autoAlpha: 0, y: -40 },
    { autoAlpha: 1, y: 0, duration: DURATION.base, delay: DELAY, ease: EASE.out },
  );
}
