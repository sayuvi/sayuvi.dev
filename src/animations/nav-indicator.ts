import { gsap } from "./core/register";
import { DURATION, EASE } from "./core/tokens";

const SLIDE_SECONDS = 0.45;

export function trackActiveLink(bar: HTMLElement, highlight: HTMLElement): () => void {
  const place = (animate: boolean) => {
    const target = bar.querySelector<HTMLElement>('a[aria-current="true"], a[aria-current="page"]');
    if (!target) {
      gsap.to(highlight, { autoAlpha: 0, duration: DURATION.fast, overwrite: "auto" });
      return;
    }

    const next = { x: target.offsetLeft, width: target.offsetWidth, autoAlpha: 1 };
    const alreadyPlaced = Number(gsap.getProperty(highlight, "width")) > 0;
    if (animate && alreadyPlaced) {
      gsap.to(highlight, { ...next, duration: SLIDE_SECONDS, ease: EASE.out, overwrite: "auto" });
    } else {
      gsap.set(highlight, next);
    }
  };

  place(true);
  const onResize = () => place(false);
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}
