"use client";

import type { ComponentProps, PointerEvent } from "react";
import { cn } from "@/lib/utils";

function track(e: PointerEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export function Spotlight({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} onPointerMove={track} className={cn("glow", className)} />;
}
