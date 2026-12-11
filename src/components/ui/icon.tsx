import type { IconSvgElement } from "@hugeicons/react";
import { HugeiconsIcon } from "@hugeicons/react";
import type * as React from "react";
import { cn } from "@/lib/utils";

type IconProps = Omit<React.ComponentProps<typeof HugeiconsIcon>, "icon"> & { icon: IconSvgElement };

export function Icon({ className, strokeWidth = 1.75, ...props }: IconProps) {
  return (
    <HugeiconsIcon aria-hidden strokeWidth={strokeWidth} className={cn("shrink-0", className)} {...props} />
  );
}
