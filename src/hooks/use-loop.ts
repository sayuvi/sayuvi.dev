"use client";

import { useRef } from "react";
import { useGSAP } from "@/animations/core/register";
import type { LoopFactory } from "@/animations/loops/loops";
import { runLoop } from "@/animations/loops/run-loop";

export function useLoop<T extends HTMLElement>(create: LoopFactory) {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      if (ref.current) return runLoop(ref.current, create);
    },
    { scope: ref },
  );

  return ref;
}
