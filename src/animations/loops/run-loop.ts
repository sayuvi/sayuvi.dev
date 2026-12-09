import { pauseOffscreen } from "../core/pause-offscreen";
import { gsap } from "../core/register";
import { MOTION_OK } from "../core/tokens";
import type { LoopFactory } from "./loops";

export function runLoop(element: HTMLElement, create: LoopFactory): () => void {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, () => pauseOffscreen(element, create(element)));
  return () => mm.revert();
}
