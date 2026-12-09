import { gsap } from "../core/register";
import { armOnFirstInput } from "./arm";
import { drawOnScroll } from "./draw";
import { revealOnScroll } from "./reveal";
import { createSmoothScroll } from "./smooth-scroll";
import { scrubWords } from "./words";

interface ScrollMotionOptions {
  finePointer: boolean;
}

export function startScrollMotion({ finePointer }: ScrollMotionOptions): () => void {
  const stopSmoothScroll = createSmoothScroll();
  let effects: gsap.Context | undefined;

  const disarm = armOnFirstInput(() => {
    effects = gsap.context(() => {
      revealOnScroll(document, { blur: finePointer });
      scrubWords(document);
      drawOnScroll(document);
    });
  });

  return () => {
    disarm();
    effects?.revert();
    stopSmoothScroll();
  };
}
