import { numberFrom, select } from "../core/dom";
import { gsap } from "../core/register";
import { DURATION, EASE } from "../core/tokens";

const START = "top 92%";
const ALREADY_VISIBLE = 0.92;
const DEFAULT_LIFT_PX = 28;
const BLUR = "blur(8px)";

interface RevealOptions {
  blur: boolean;
}

export function revealOnScroll(root: ParentNode, { blur }: RevealOptions): void {
  for (const el of select<HTMLElement>("[data-reveal]", root)) {
    if (el.getBoundingClientRect().top < window.innerHeight * ALREADY_VISIBLE) continue;

    gsap.from(el, {
      autoAlpha: 0,
      y: numberFrom(el.dataset.revealY, DEFAULT_LIFT_PX),
      delay: numberFrom(el.dataset.revealDelay, 0),
      duration: DURATION.base,
      ease: EASE.out,
      ...(blur && { filter: BLUR }),
      clearProps: "opacity,visibility,transform,filter",
      scrollTrigger: { trigger: el, start: START, once: true },
    });
  }
}
