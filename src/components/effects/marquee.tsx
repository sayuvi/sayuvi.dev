"use client";

import { useRef } from "react";
import { useGSAP } from "@/animations/core/register";
import { runMarquee } from "@/animations/marquee";

interface MarqueeProps {
  items: readonly string[];
  label: string;
  duration?: number;
}

export function Marquee({ items, label, duration = 36 }: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const group = [...items, ...items];

  useGSAP(
    () => {
      if (root.current && track.current) return runMarquee(root.current, track.current, duration);
    },
    { scope: root, dependencies: [duration] },
  );

  return (
    <div ref={root} role="group" aria-label={label} className="marquee-mask overflow-hidden">
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div ref={track} aria-hidden className="flex w-max py-3 will-change-transform">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {group.map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center">
                <span className="px-4 text-[clamp(2.75rem,11vw,8rem)] leading-none font-semibold tracking-tighter transition-colors duration-300 hover:text-vermilion md:px-8">
                  {item}
                </span>
                <span className="text-[clamp(1.5rem,5vw,4rem)] leading-none font-light text-vermilion/70">
                  /
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
