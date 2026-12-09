import { gsap } from "../core/register";
import { EASE } from "../core/tokens";

export type LoopFactory = (element: Element) => gsap.core.Animation;

export const float: LoopFactory = (element) =>
  gsap.to(element, { y: 6, duration: 1.2, ease: EASE.soft, yoyo: true, repeat: -1 });

export const flicker: LoopFactory = (element) =>
  gsap
    .timeline({ repeat: -1 })
    .to(element, { opacity: 0.55, duration: 0.06 }, "+=2.3")
    .to(element, { opacity: 1, duration: 0.06 })
    .to(element, { opacity: 0.8, duration: 0.06 }, "+=1.4")
    .to(element, { opacity: 1, duration: 0.06 });

export const pulse: LoopFactory = (element) =>
  gsap.to(element, { opacity: 0.3, duration: 0.9, ease: EASE.soft, yoyo: true, repeat: -1 });
