"use client";

import type { ComponentProps } from "react";
import { flicker, float, pulse } from "@/animations/loops/loops";
import { useLoop } from "@/hooks/use-loop";

type SpanProps = Omit<ComponentProps<"span">, "ref">;

export function Float(props: SpanProps) {
  const ref = useLoop<HTMLSpanElement>(float);
  return <span ref={ref} {...props} />;
}

export function Flicker(props: SpanProps) {
  const ref = useLoop<HTMLSpanElement>(flicker);
  return <span ref={ref} {...props} />;
}

export function Pulse(props: SpanProps) {
  const ref = useLoop<HTMLSpanElement>(pulse);
  return <span ref={ref} {...props} />;
}
