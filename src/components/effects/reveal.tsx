import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  return (
    <div data-reveal data-reveal-y={y} data-reveal-delay={delay} className={className}>
      {children}
    </div>
  );
}
