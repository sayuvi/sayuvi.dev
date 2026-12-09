import { select } from "../core/dom";
import { gsap } from "../core/register";
import { EASE } from "../core/tokens";

const DIMMED = 0.16;
const WORD_STAGGER = 0.4;
const WORD_FADE = 1.2;

export function scrubWords(root: ParentNode): void {
  for (const paragraph of select<HTMLElement>("[data-words]", root)) {
    const words = paragraph.querySelectorAll("span");
    if (!words.length) continue;

    gsap.fromTo(
      words,
      { opacity: DIMMED },
      {
        opacity: 1,
        ease: EASE.linear,
        duration: WORD_FADE,
        stagger: WORD_STAGGER,
        scrollTrigger: { trigger: paragraph, start: "top 90%", end: "bottom 45%", scrub: true },
      },
    );
  }
}
