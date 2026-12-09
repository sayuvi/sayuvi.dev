"use client";

import { cn } from "cn";
import type { ComponentProps, PointerEvent } from "react";

function track(e: PointerEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export function Spotlight({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} onPointerMove={track} className={cn("glow", className)} />;
}
