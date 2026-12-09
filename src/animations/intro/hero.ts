import { select } from "../core/dom";
import { gsap } from "../core/register";
import { DURATION, EASE } from "../core/tokens";
import { releaseFromCssFallback } from "./css-fallback";

const AT = { pond: 0.2, handle: 0.3, kana: 0.5, tagline: 0.9, meta: 1.2 } as const;

const part = (name: string) => `[data-intro="${name}"]`;
const SETTLED = { autoAlpha: 1, y: 0, filter: "blur(0px)" } as const;

export function playHeroIntro(scope: Element): void {
  const items = select<HTMLElement>("[data-intro]", scope);
  if (releaseFromCssFallback(items)) return;

  gsap
    .timeline({ defaults: { ease: EASE.out } })
    .fromTo(part("canvas"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6 }, AT.pond)
    .fromTo(
      part("char"),
      { autoAlpha: 0, y: "40%", filter: "blur(18px)" },
      { ...SETTLED, duration: 1, stagger: 0.07 },
      AT.handle,
    )
    .fromTo(part("kana"), { autoAlpha: 0, y: 10 }, { ...SETTLED, duration: DURATION.base }, AT.kana)
    .fromTo(part("tagline"), { autoAlpha: 0, y: 14 }, { ...SETTLED, duration: DURATION.base }, AT.tagline)
    .fromTo(part("meta"), { autoAlpha: 0, y: 8 }, { ...SETTLED, duration: DURATION.base }, AT.meta);
}
