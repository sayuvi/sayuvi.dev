import { select } from "./core/dom";
import { gsap } from "./core/register";
import { EASE, motionSeconds } from "./core/tokens";

const SECONDS = 0.4;

export function enterRows(scope: Element): void {
  gsap.from(select("[data-row]", scope), {
    autoAlpha: 0,
    x: -16,
    duration: motionSeconds(SECONDS),
    stagger: 0.05,
    ease: EASE.out,
    clearProps: "opacity,visibility,transform",
  });
}

interface SelectionOptions {
  swapCard: boolean;
}

export function syncSelection(
  scope: Element,
  selectedId: string | undefined,
  { swapCard }: SelectionOptions,
): void {
  const seconds = motionSeconds(SECONDS);
  const tween = { duration: seconds, ease: EASE.out, overwrite: "auto" } as const;

  for (const panel of select<HTMLElement>("[data-inline-detail]", scope)) {
    const open = panel.dataset.id === selectedId;
    const state = { height: open ? "auto" : 0, autoAlpha: open ? 1 : 0 };

    if (panel.dataset.ready) {
      gsap.to(panel, { ...state, ...tween });
    } else {
      panel.dataset.ready = "1";
      gsap.set(panel, state);
    }
  }

  for (const title of select<HTMLElement>("[data-title]", scope)) {
    gsap.to(title, { x: title.dataset.id === selectedId ? 10 : 0, ...tween });
  }

  for (const star of select<HTMLElement>("[data-star]", scope)) {
    const open = star.dataset.id === selectedId;
    gsap.to(star, { scale: open ? 1 : 0, autoAlpha: open ? 1 : 0, ...tween });
  }

  if (swapCard) {
    gsap.fromTo(
      select("[data-detail-card]", scope),
      { autoAlpha: 0, y: 16, filter: "blur(6px)" },
      {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: seconds,
        ease: EASE.out,
        clearProps: "filter,transform",
      },
    );
  }
}
