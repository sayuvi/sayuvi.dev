import { gsap } from "../core/register";

export function releaseFromCssFallback(items: HTMLElement[]): boolean {
  const alreadyShown = items.some((el) => Number.parseFloat(getComputedStyle(el).opacity) > 0);
  gsap.set(items, { animation: "none", ...(alreadyShown && { autoAlpha: 1 }) });
  return alreadyShown;
}
