"use client";

import { gsap, useGSAP } from "@/animations/core/register";
import { FINE_POINTER, MOTION_OK, type MotionConditions } from "@/animations/core/tokens";
import { startScrollMotion } from "@/animations/scroll";
import "lenis/dist/lenis.css";

export function MotionRoot() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add({ motion: MOTION_OK, finePointer: FINE_POINTER }, (context) => {
      const { motion, finePointer } = context.conditions as unknown as MotionConditions;
      if (motion) return startScrollMotion({ finePointer });
    });

    return () => mm.revert();
  });

  return null;
}
