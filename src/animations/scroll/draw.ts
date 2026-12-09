import { select } from "../core/dom";
import { gsap } from "../core/register";
import { EASE } from "../core/tokens";

export function drawOnScroll(root: ParentNode): void {
  for (const svg of select<SVGElement>("[data-draw]", root)) {
    gsap.fromTo(
      svg.querySelectorAll("path"),
      { attr: { "stroke-dasharray": "1 2", "stroke-dashoffset": 1.02 } },
      {
        attr: { "stroke-dashoffset": 0 },
        ease: EASE.inOut,
        scrollTrigger: { trigger: svg, start: "center 90%", end: "center 35%", scrub: 0.6 },
      },
    );
  }
}
