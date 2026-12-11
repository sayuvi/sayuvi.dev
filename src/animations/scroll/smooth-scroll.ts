import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../core/register";

const ANCHOR_OFFSET = -24;

export function createSmoothScroll(): () => void {
  const lenis = new Lenis({ lerp: 0.09, autoRaf: false });

  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const onClick = (event: MouseEvent) => {
    const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;
    event.preventDefault();
    const hash = anchor.getAttribute("href") ?? "#";
    if (hash === "#" || hash === "#top") return void lenis.scrollTo(0);
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;
    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || -ANCHOR_OFFSET;
    lenis.scrollTo(target, { offset: -margin });
  };
  document.addEventListener("click", onClick);

  return () => {
    document.removeEventListener("click", onClick);
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  };
}
