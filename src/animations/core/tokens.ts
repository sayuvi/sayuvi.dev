export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (min-width: 768px)";

export interface MotionConditions {
  motion: boolean;
  finePointer: boolean;
}

export const EASE = {
  out: "power3.out",
  inOut: "power2.inOut",
  soft: "sine.inOut",
  linear: "none",
} as const;

export const DURATION = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
} as const;

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function motionSeconds(seconds: number): number {
  return prefersReducedMotion() ? 0 : seconds;
}
