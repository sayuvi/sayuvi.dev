"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

interface ClockProps {
  tz: string;
  label: string;
  className?: string;
}

const TICK_MS = 10000;

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, TICK_MS);
  return () => clearInterval(id);
}

export function Clock({ tz, label, className }: ClockProps) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat("ja-JP", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(
        new Date(),
      ),
    () => "--:--",
  );

  return (
    <div className={cn(className)}>
      <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="font-mono text-sm tabular-nums">{time}</div>
    </div>
  );
}
