import { pauseOffscreen } from "./core/pause-offscreen";
import { gsap } from "./core/register";
import { EASE, MOTION_OK } from "./core/tokens";

const EASE_TO_HALT_SECONDS = 0.6;

export function runMarquee(root: HTMLElement, track: HTMLElement, secondsPerLoop: number): () => void {
  const mm = gsap.matchMedia();

  mm.add(MOTION_OK, () => {
    const loop = gsap.to(track, { xPercent: -50, duration: secondsPerLoop, ease: EASE.linear, repeat: -1 });
    pauseOffscreen(root, loop);

    const setSpeed = (timeScale: number) =>
      gsap.to(loop, { timeScale, duration: EASE_TO_HALT_SECONDS, overwrite: true });
    const onEnter = (event: PointerEvent) => event.pointerType === "mouse" && setSpeed(0);
    const onLeave = (event: PointerEvent) => event.pointerType === "mouse" && setSpeed(1);

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
    };
  });

  return () => mm.revert();
}
